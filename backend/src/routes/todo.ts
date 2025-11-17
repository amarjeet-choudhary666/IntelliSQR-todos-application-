import { Router } from 'express';
import { createTodo, getTodos, updateTodo, deleteTodo, markTodoComplete } from '../controller/todoController';
import { authenticate } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();

router.use(authenticate); // All todo routes require authentication

router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
], createTodo);

router.get('/', getTodos);

router.put('/:id', [
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
], updateTodo);

router.delete('/:id', deleteTodo);

router.patch('/:id/toggle', markTodoComplete);

export default router;