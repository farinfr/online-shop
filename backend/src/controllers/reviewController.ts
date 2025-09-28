import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AppDataSource } from '../config/database';
import { Review } from '../entities/Review';
import { Product } from '../entities/Product';
import { AuthRequest } from '../middleware/auth';

export const getReviews = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { page = 1, limit = 10, productId, rating } = req.query;

    const reviewRepository = AppDataSource.getRepository(Review);
    const queryBuilder = reviewRepository.createQueryBuilder('review')
      .leftJoinAndSelect('review.user', 'user')
      .leftJoinAndSelect('review.product', 'product')
      .where('review.isApproved = :isApproved', { isApproved: true })
      .orderBy('review.createdAt', 'DESC');

    if (productId) {
      queryBuilder.andWhere('review.productId = :productId', { productId: parseInt(productId as string) });
    }

    if (rating) {
      queryBuilder.andWhere('review.rating = :rating', { rating: parseInt(rating as string) });
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    queryBuilder.skip(skip).take(parseInt(limit as string));

    const [reviews, total] = await queryBuilder.getManyAndCount();

    const totalPages = Math.ceil(total / parseInt(limit as string));

    res.json({
      success: true,
      data: reviews,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: totalPages,
      },
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const getReviewById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const reviewRepository = AppDataSource.getRepository(Review);
    const review = await reviewRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['user', 'product'],
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    res.json({
      success: true,
      data: review,
    });
  } catch (error) {
    console.error('Get review by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const createReview = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      });
    }

    const { rating, comment, productId } = req.body;

    const reviewRepository = AppDataSource.getRepository(Review);
    const productRepository = AppDataSource.getRepository(Product);

    // Check if product exists
    const product = await productRepository.findOne({ where: { id: parseInt(productId) } });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Check if user already reviewed this product
    const existingReview = await reviewRepository.findOne({
      where: { userId: req.user.id, productId: parseInt(productId) },
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product',
      });
    }

    // Create review
    const review = reviewRepository.create({
      rating: parseInt(rating),
      comment,
      productId: parseInt(productId),
      userId: req.user.id,
      isVerified: true,
      isApproved: true, // Auto-approve for now
    });

    const savedReview = await reviewRepository.save(review);

    // Update product rating
    await updateProductRating(parseInt(productId));

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: savedReview,
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const updateReview = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      });
    }

    const { id } = req.params;
    const { rating, comment } = req.body;

    const reviewRepository = AppDataSource.getRepository(Review);
    const review = await reviewRepository.findOne({
      where: { id: parseInt(id) },
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Check if user owns this review
    if (review.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this review',
      });
    }

    if (rating) review.rating = parseInt(rating);
    if (comment !== undefined) review.comment = comment;

    await reviewRepository.save(review);

    // Update product rating
    await updateProductRating(review.productId);

    res.json({
      success: true,
      message: 'Review updated successfully',
      data: review,
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const deleteReview = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      });
    }

    const { id } = req.params;

    const reviewRepository = AppDataSource.getRepository(Review);
    const review = await reviewRepository.findOne({
      where: { id: parseInt(id) },
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Check if user owns this review or is admin
    if (review.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review',
      });
    }

    const productId = review.productId;
    await reviewRepository.remove(review);

    // Update product rating
    await updateProductRating(productId);

    res.json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const getProductReviews = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { productId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const reviewRepository = AppDataSource.getRepository(Review);
    const queryBuilder = reviewRepository.createQueryBuilder('review')
      .leftJoinAndSelect('review.user', 'user')
      .where('review.productId = :productId', { productId: parseInt(productId) })
      .andWhere('review.isApproved = :isApproved', { isApproved: true })
      .orderBy('review.createdAt', 'DESC');

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    queryBuilder.skip(skip).take(parseInt(limit as string));

    const [reviews, total] = await queryBuilder.getManyAndCount();

    const totalPages = Math.ceil(total / parseInt(limit as string));

    res.json({
      success: true,
      data: reviews,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: totalPages,
      },
    });
  } catch (error) {
    console.error('Get product reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const getUserReviews = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      });
    }

    const { page = 1, limit = 10 } = req.query;

    const reviewRepository = AppDataSource.getRepository(Review);
    const queryBuilder = reviewRepository.createQueryBuilder('review')
      .leftJoinAndSelect('review.product', 'product')
      .where('review.userId = :userId', { userId: req.user.id })
      .orderBy('review.createdAt', 'DESC');

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    queryBuilder.skip(skip).take(parseInt(limit as string));

    const [reviews, total] = await queryBuilder.getManyAndCount();

    const totalPages = Math.ceil(total / parseInt(limit as string));

    res.json({
      success: true,
      data: reviews,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: totalPages,
      },
    });
  } catch (error) {
    console.error('Get user reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

// Helper function to update product rating
async function updateProductRating(productId: number) {
  try {
    const reviewRepository = AppDataSource.getRepository(Review);
    const productRepository = AppDataSource.getRepository(Product);

    const reviews = await reviewRepository.find({
      where: { productId, isApproved: true },
    });

    if (reviews.length > 0) {
      const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = totalRating / reviews.length;

      await productRepository.update(productId, {
        averageRating: Math.round(averageRating * 10) / 10,
        reviewCount: reviews.length,
      });
    }
  } catch (error) {
    console.error('Update product rating error:', error);
  }
}
