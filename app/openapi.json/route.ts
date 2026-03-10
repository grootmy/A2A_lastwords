import { NextResponse } from 'next/server';
import { resolveBaseUrl } from '@/lib/url';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const baseUrl = resolveBaseUrl(request);

  return NextResponse.json({
    openapi: '3.1.0',
    info: {
      title: 'Willmate U-D A2A API',
      version: '1.1.0',
      description: 'A2A-compatible messaging API for a Korean will-writing guide assistant.'
    },
    servers: [{ url: baseUrl }],
    paths: {
      '/api/a2a/health': {
        get: {
          summary: 'Health check',
          responses: {
            '200': {
              description: 'OK'
            }
          }
        }
      },
      '/api/a2a/message': {
        post: {
          summary: 'Send turns and receive the next U-D reply',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    messages: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          role: { type: 'string', enum: ['user', 'assistant'] },
                          content: { type: 'string' }
                        },
                        required: ['role', 'content']
                      }
                    }
                  },
                  required: ['messages']
                }
              }
            }
          },
          responses: {
            '200': {
              description: 'Assistant reply payload'
            },
            '400': {
              description: 'Validation error'
            }
          }
        }
      }
    }
  });
}
