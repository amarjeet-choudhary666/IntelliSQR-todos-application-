"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const mongoose_1 = __importDefault(require("mongoose"));
const apiError_1 = require("../utils/apiError");
const asyncHandler_1 = require("../utils/asyncHandler");
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
exports.authenticate = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        throw new apiError_1.ApiError(401, 'Access denied. No token provided.');
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, ACCESS_TOKEN_SECRET);
        req.userId = new mongoose_1.default.Types.ObjectId(decoded.userId);
        next();
    }
    catch (error) {
        throw new apiError_1.ApiError(401, 'Invalid token.');
    }
});
