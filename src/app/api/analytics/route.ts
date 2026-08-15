import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Accept event
    return NextResponse.json({ success: true, logged: body.eventType });
  } catch (e) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
