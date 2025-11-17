"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const auth_1 = __importDefault(require("./routes/auth"));
const todo_1 = __importDefault(require("./routes/todo"));
const apiError_1 = require("./utils/apiError");
const log_1 = require("./models/log");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const app = (0, express_1.default)();
exports.app = app;
app.use((0, cors_1.default)({
    origin: ["http://localhost:5173", "http://localhost:5173"],
    credentials: true
}));
app.use(express_1.default.json({ limit: "16kb" }));
app.use(express_1.default.urlencoded({ extended: true, limit: "16kb" }));
app.use((0, cookie_parser_1.default)());
app.use("/api/auth", auth_1.default);
app.use("/api/todos", todo_1.default);
app.use((err, req, res, next) => {
    let error = err;
    if (!(error instanceof apiError_1.ApiError)) {
        const statusCode = error.statusCode || error instanceof mongoose_1.default.Error ? 400 : 500;
        const message = error.message || "Something went wrong";
        error = new apiError_1.ApiError(statusCode, message, error?.errors, error.stack);
    }
    const response = {
        ...error,
        message: error.message,
        ...(process.env.NODE_ENV === "development" ? { stack: error.stack } : {}),
    };
    log_1.Log.create({
        message: error.message,
        level: 'error',
        user: req.userId,
        stack: error.stack,
    }).catch(logErr => console.error('Failed to log error:', logErr));
    return res.status(error.statusCode).json(response);
});
