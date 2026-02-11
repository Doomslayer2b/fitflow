import { prisma } from '@/app/lib/prisma';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';


export async function POST(request: NextRequest) {
    const body = await request.json();
    const routine = await prisma.routineTemplate.create({
        data: {
            name: body.name,
            userId: body.userId,
        },
    });
    return NextResponse.json(routine);
}

export async function GET() {
    const routines = await prisma.routineTemplate.findMany();
    return NextResponse.json(routines);
}
