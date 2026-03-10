import { NextResponse } from 'next/server';
import { resolveBaseUrl } from '@/lib/url';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const baseUrl = resolveBaseUrl(request);

  return NextResponse.json(
    {
      schema_version: 'v1',
      protocol: 'A2A',
      name_for_human: '유언 메이트, 유디(U-D)',
      name_for_model: 'willmate_ud',
      description_for_human:
        '채팅으로 유언 초안을 만들고 공증 준비를 안내하는 따뜻한 유언 가이드 에이전트',
      description_for_model:
        'A Korean A2A will-writing guide. Keep a warm friendly tone, collect user inputs one by one, produce a draft will, then explain notarization steps without definitive legal advice.',
      url: baseUrl,
      auth: {
        type: 'none'
      },
      api: {
        type: 'openapi',
        url: `${baseUrl}/openapi.json`
      },
      capabilities: {
        streaming: false,
        state_transition_history: true
      },
      default_input_modes: ['text'],
      default_output_modes: ['text'],
      endpoints: {
        health: `${baseUrl}/api/a2a/health`,
        message: `${baseUrl}/api/a2a/message`
      },
      skills: [
        {
          id: 'will-draft-guide-ko',
          name: '한국어 유언장 초안 작성 가이드',
          description:
            '친근한 대화로 유언장 핵심 항목을 수집하고 초안 및 공증 준비 체크를 안내합니다.'
        }
      ]
    },
    {
      headers: {
        'Cache-Control': 'no-store'
      }
    }
  );
}
