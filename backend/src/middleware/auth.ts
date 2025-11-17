import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { ApiError } from '../utils/apiError';
import { asyncHandler } from '../utils/asyncHandler';

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

export const authenticate = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    throw new ApiError(401, 'Access denied. No token provided.');
  }

  try {
    const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET!) as any;
    (req as any).userId = new mongoose.Types.ObjectId(decoded.userId);
    next();
  } catch (error) {
    throw new ApiError(401, 'Invalid token.');
  }
});