import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Experience } from '@/lib/models';
import { auth } from '@/auth';

export async function GET() {
    try {
        await connectDB();
        const experience = await Experience.find({}).sort({ startDate: -1 });
        return NextResponse.json(experience);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch experience' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const body = await req.json();
        const experience = await Experience.create(body);
        return NextResponse.json(experience, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 });
    }
}
