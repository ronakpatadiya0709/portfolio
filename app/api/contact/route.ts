import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Message } from '@/lib/models';

export async function POST(req: Request) {
    try {
        await connectDB();
        const body = await req.json();

        // Simple validation
        if (!body.name || !body.email || !body.message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const message = await Message.create(body);
        return NextResponse.json(message, { status: 201 });
    } catch (error) {
        console.error("Failed to create message:", error);
        return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
    }
}
