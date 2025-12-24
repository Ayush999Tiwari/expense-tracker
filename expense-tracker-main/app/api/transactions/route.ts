import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Transaction from '@/models/Transaction';

// This tells Next.js to always render this route dynamically
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    // Get query parameters
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;
    
    // Get transactions with pagination
    const transactions = await Transaction.find({})
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Transaction.countDocuments({});
    
    return NextResponse.json({
      success: true,
      count: transactions.length,
      total,
      data: transactions,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json(
      { success: false, message: 'Error fetching transactions' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    
    const body = await req.json();
    
    // Log the received data for debugging
    console.log('Received transaction data:', body);
    
    // Validate required fields
    if (!body.date) {
      return NextResponse.json(
        { success: false, message: 'Date is required' },
        { status: 400 }
      );
    }
    
    if (!body.amount || isNaN(Number(body.amount))) {
      return NextResponse.json(
        { success: false, message: 'Valid amount is required' },
        { status: 400 }
      );
    }
    
    if (!body.type || !['income', 'expense'].includes(body.type)) {
      return NextResponse.json(
        { success: false, message: 'Type must be either income or expense' },
        { status: 400 }
      );
    }
    
    // Create new transaction
    const transaction = await Transaction.create(body);
    
    console.log('Transaction created successfully:', transaction);
    
    return NextResponse.json({
      success: true,
      data: transaction
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating transaction:', error);
    
    // Handle validation errors
    if ((error as any).name === 'ValidationError') {
      const messages = Object.values((error as any).errors).map((val: any) => val.message);
      
      return NextResponse.json(
        { success: false, message: messages.join(', ') },
        { status: 400 }
      );
    }
    
    // Handle MongoDB connection errors
    if ((error as any).name === 'MongooseServerSelectionError') {
      return NextResponse.json(
        { success: false, message: 'Database connection error. Please try again later.' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { success: false, message: 'Error creating transaction: ' + ((error as Error).message || 'Unknown error') },
      { status: 500 }
    );
  }
}
