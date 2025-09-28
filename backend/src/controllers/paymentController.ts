import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AppDataSource } from '../config/database';
import { Payment, PaymentStatus, PaymentMethod } from '../entities/Payment';
import { Order } from '../entities/Order';
import { AuthRequest } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

export const getPayments = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { page = 1, limit = 10, status } = req.query;

    const paymentRepository = AppDataSource.getRepository(Payment);
    const queryBuilder = paymentRepository.createQueryBuilder('payment')
      .leftJoinAndSelect('payment.order', 'order')
      .leftJoinAndSelect('order.user', 'user')
      .orderBy('payment.createdAt', 'DESC');

    if (status) {
      queryBuilder.andWhere('payment.status = :status', { status });
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    queryBuilder.skip(skip).take(parseInt(limit as string));

    const [payments, total] = await queryBuilder.getManyAndCount();

    const totalPages = Math.ceil(total / parseInt(limit as string));

    res.json({
      success: true,
      data: payments,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: totalPages,
      },
    });
  } catch (error) {
    console.error('Get payments error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const getPaymentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const paymentRepository = AppDataSource.getRepository(Payment);
    const payment = await paymentRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['order', 'order.user'],
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    res.json({
      success: true,
      data: payment,
    });
  } catch (error) {
    console.error('Get payment by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const createPayment = async (req: AuthRequest, res: Response) => {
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

    const { orderId, amount, method, notes } = req.body;

    const paymentRepository = AppDataSource.getRepository(Payment);
    const orderRepository = AppDataSource.getRepository(Order);

    // Check if order exists and belongs to user
    const order = await orderRepository.findOne({
      where: { id: orderId },
      relations: ['user'],
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (order.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to create payment for this order',
      });
    }

    // Create payment
    const payment = paymentRepository.create({
      transactionId: `TXN-${Date.now()}-${uuidv4().substring(0, 8)}`,
      amount: parseFloat(amount),
      method: method as PaymentMethod,
      status: PaymentStatus.PENDING,
      notes,
      orderId: parseInt(orderId),
    });

    const savedPayment = await paymentRepository.save(payment);

    res.status(201).json({
      success: true,
      message: 'Payment created successfully',
      data: savedPayment,
    });
  } catch (error) {
    console.error('Create payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const updatePaymentStatus = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { id } = req.params;
    const { status, gatewayResponse, gatewayTransactionId, notes } = req.body;

    const paymentRepository = AppDataSource.getRepository(Payment);
    const payment = await paymentRepository.findOne({ where: { id: parseInt(id) } });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    payment.status = status as PaymentStatus;
    if (gatewayResponse) payment.gatewayResponse = gatewayResponse;
    if (gatewayTransactionId) payment.gatewayTransactionId = gatewayTransactionId;
    if (notes) payment.notes = notes;

    await paymentRepository.save(payment);

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      data: payment,
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const getUserPayments = async (req: AuthRequest, res: Response) => {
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

    const paymentRepository = AppDataSource.getRepository(Payment);
    const queryBuilder = paymentRepository.createQueryBuilder('payment')
      .leftJoinAndSelect('payment.order', 'order')
      .where('order.userId = :userId', { userId: req.user.id })
      .orderBy('payment.createdAt', 'DESC');

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    queryBuilder.skip(skip).take(parseInt(limit as string));

    const [payments, total] = await queryBuilder.getManyAndCount();

    const totalPages = Math.ceil(total / parseInt(limit as string));

    res.json({
      success: true,
      data: payments,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: totalPages,
      },
    });
  } catch (error) {
    console.error('Get user payments error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
