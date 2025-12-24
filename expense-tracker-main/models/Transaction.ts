import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  date: Date;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  userId?: string; // For future user authentication
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema: Schema = new Schema({
  date: {
    type: Date,
    required: [true, 'Please provide a date'],
    default: Date.now,
    // Add a setter to ensure proper date parsing
    set: (v: any) => {
      // If it's already a Date object, return it
      if (v instanceof Date) return v;
      // Otherwise try to parse it
      return new Date(v);
    }
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true,
    maxlength: [100, 'Description cannot be more than 100 characters']
  },
  amount: {
    type: Number,
    required: [true, 'Please provide an amount'],
    min: [0, 'Amount must be positive'],
    // Add a setter to ensure proper number conversion
    set: (v: any) => {
      if (typeof v === 'number') return v;
      return Number(v);
    }
  },
  type: {
    type: String,
    required: [true, 'Please specify if this is income or expense'],
    enum: {
      values: ['income', 'expense'],
      message: 'Type must be either income or expense'
    }
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    trim: true
  },
  userId: {
    type: String,
    // This will be required when you implement authentication
  }
}, {
  timestamps: true
});

// Add a pre-save hook to validate the data
TransactionSchema.pre('save', function(next) {
  // Validate date
  const dateValue = this.get('date') as Date;
  if (dateValue && isNaN(dateValue.getTime())) {
    next(new Error('Invalid date format'));
    return;
  }
  
  // Validate amount
  const amountValue = this.get('amount') as number;
  if (amountValue !== undefined && isNaN(amountValue)) {
    next(new Error('Amount must be a valid number'));
    return;
  }
  
  next();
});

// Check if the model is already defined to prevent overwriting during hot reloads
export default mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);
