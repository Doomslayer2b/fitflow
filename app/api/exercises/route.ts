
import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";


export async function GET() {
    const exercises = await prisma.exercise.findMany();
    return NextResponse.json(exercises);
}