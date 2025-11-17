import mongoose, { Schema, Document } from 'mongoose';

export interface ILog extends Document {
  message: string;
  level: 'error' | 'warn' | 'info';
  user?: mongoose.Types.ObjectId;
  timestamp: Date;
  stack?: string;
}

const logSchema: Schema<ILog> = new Schema({
  message: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    enum: ['error', 'warn', 'info'],
    default: 'info',
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  stack: {
    type: String,
  },
});

export const Log = mongoose.model<ILog>('Log', logSchema);