"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markTodoComplete = exports.deleteTodo = exports.updateTodo = exports.getTodos = exports.createTodo = void 0;
const todo_1 = require("../models/todo");
const log_1 = require("../models/log");
const apiError_1 = require("../utils/apiError");
const asyncHandler_1 = require("../utils/asyncHandler");
const logError = async (message, user, stack) => {
    try {
        await log_1.Log.create({ message, level: 'error', user, stack });
    }
    catch (err) {
        console.error('Failed to log error:', err);
    }
};
exports.createTodo = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { title, description } = req.body;
    const userId = req.userId;
    if (!title) {
        throw new apiError_1.ApiError(400, 'Title is required');
    }
    const todo = await todo_1.Todo.create({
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
exports.getTodos = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const userId = req.userId;
    const todos = await todo_1.Todo.find({ user: userId }).sort({ createdAt: -1 });
    res.json({
        success: true,
        statusCode: 200,
        data: todos,
        message: 'Todos retrieved successfully'
    });
});
exports.updateTodo = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    const userId = req.userId;
    const todo = await todo_1.Todo.findOne({ _id: id, user: userId });
    if (!todo) {
        throw new apiError_1.ApiError(404, 'Todo not found');
    }
    if (title !== undefined)
        todo.title = title;
    if (description !== undefined)
        todo.description = description;
    if (completed !== undefined)
        todo.completed = completed;
    await todo.save();
    res.json({
        success: true,
        statusCode: 200,
        data: todo,
        message: 'Todo updated successfully'
    });
});
exports.deleteTodo = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { id } = req.params;
    const userId = req.userId;
    const todo = await todo_1.Todo.findOneAndDelete({ _id: id, user: userId });
    if (!todo) {
        throw new apiError_1.ApiError(404, 'Todo not found');
    }
    res.json({
        success: true,
        statusCode: 200,
        data: {},
        message: 'Todo deleted successfully'
    });
});
exports.markTodoComplete = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { id } = req.params;
    const userId = req.userId;
    const todo = await todo_1.Todo.findOne({ _id: id, user: userId });
    if (!todo) {
        throw new apiError_1.ApiError(404, 'Todo not found');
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
