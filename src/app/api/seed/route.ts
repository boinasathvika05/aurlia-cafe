import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    { error: 'Public seed API disabled in production. Use local CLI scripts/seed.ts instead.' },
    { status: 403 }
  );
}
