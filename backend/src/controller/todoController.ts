import { Request, Response, NextFunction } from 'express';
import { Todo } from '../models/todo';
import { Log } from '../models/log';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

const logError = async (message: string, user?: string, stack?: string) => {
  try {
    await Log.create({ message, level: 'error', user, stack });
  } catch (err) {
    console.error('Failed to log error:', err);
  }
};

export const createTodo = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { title, description } = req.body;
  const userId = (req as any).userId;

  if (!title) {
    throw new ApiError(400, 'Title is required');
  }

  const todo = await Todo.create({
    title,
    description,
    user: userId,
  });

  res.status(201).json({
    success: true,
    statusCode: 201,
    data: todo,
    message: 'Todo created successfully'
  });
});

export const getTodos = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = (req as any).userId;

  const todos = await Todo.find({ user: userId }).sort({ createdAt: -1 });

  res.json({
    success: true,
    statusCode: 200,
    data: todos,
    message: 'Todos retrieved successfully'
  });
});

export const updateTodo = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  const userId = (req as any).userId;

  const todo = await Todo.findOne({ _id: id, user: userId });
  if (!todo) {
    throw new ApiError(404, 'Todo not found');
  }

  if (title !== undefined) todo.title = title;
  if (description !== undefined) todo.description = description;
  if (completed !== undefined) todo.completed = completed;

  await todo.save();

  res.json({
    success: true,
    statusCode: 200,
    data: todo,
    message: 'Todo updated successfully'
  });
});

export const deleteTodo = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const userId = (req as any).userId;

  const todo = await Todo.findOneAndDelete({ _id: id, user: userId });
  if (!todo) {
    throw new ApiError(404, 'Todo not found');
  }

  res.json({
    success: true,
    statusCode: 200,
    data: {},
    message: 'Todo deleted successfully'
  });
});

export const markTodoComplete = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const userId = (req as any).userId;

  const todo = await Todo.findOne({ _id: id, user: userId });
  if (!todo) {
    throw new ApiError(404, 'Todo not found');
  }

  todo.completed = !todo.completed;
  await todo.save();

  res.json({
    success: true,
    statusCode: 200,
    data: todo,
    message: `Todo marked as ${todo.completed ? 'completed' : 'incomplete'}`
  });
});