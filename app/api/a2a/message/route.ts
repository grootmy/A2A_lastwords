import { NextResponse } from 'next/server';
import { RequestSchema, generateAgentReply } from '@/lib/agent';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = RequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Invalid request',
        details: parsed.error.flatten()
      },
      { status: 400 }
    );
  }

  const reply = generateAgentReply(parsed.data.messages);

  return NextResponse.json({
    role: 'assistant',
    content: reply,
    protocol: 'A2A',
    version: '1.1.0'
  });
}
