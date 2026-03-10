import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'willmate-u-d',
    protocol: 'A2A'
  });
}
