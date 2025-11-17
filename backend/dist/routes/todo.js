"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const todoController_1 = require("../controller/todoController");
const auth_1 = require("../middleware/auth");
const express_validator_1 = require("express-validator");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.post('/', [
    (0, express_validator_1.body)('title').notEmpty().withMessage('Title is required'),
], todoController_1.createTodo);
router.get('/', todoController_1.getTodos);
router.put('/:id', [
    (0, express_validator_1.body)('title').optional().notEmpty().withMessage('Title cannot be empty'),
], todoController_1.updateTodo);
router.delete('/:id', todoController_1.deleteTodo);
router.patch('/:id/toggle', todoController_1.markTodoComplete);
exports.default = router;
