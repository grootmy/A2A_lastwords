# 유언 메이트, 유디(U-D) - A2A Agent

채팅으로 유언장 초안을 작성하고 공증 준비를 안내하는 한국어 A2A 에이전트입니다.

## 핵심 기능
- 친근한 해요체 + 이모지 톤으로 유언 대화 진행
- Step-by-step 수집: 마음 한마디 → 재산/물건 정리 → 유언집행자
- 유언장 초안 자동 생성
- 공증 필요성 및 준비물(증인 2명, 신분증, 수수료) 안내
- A2A 에이전트 카드 노출: `/.well-known/agent.json`

## 엔드포인트
- `GET /.well-known/agent.json`
- `GET /openapi.json`
- `GET /api/a2a/health`
- `POST /api/a2a/message`

## 로컬 실행
```bash
npm install
npm run dev
```

- UI: `http://localhost:3000`
- Agent Card: `http://localhost:3000/.well-known/agent.json`

## Vercel 배포 체크리스트 (바로 배포용)
1. GitHub 저장소를 Vercel에 Import
2. Framework Preset: **Next.js** (자동)
3. 환경변수 설정
   - `NEXT_PUBLIC_BASE_URL=https://<your-domain>.vercel.app`
4. Deploy 클릭
5. 배포 후 필수 확인
   - `https://<your-domain>.vercel.app/.well-known/agent.json`
   - `https://<your-domain>.vercel.app/openapi.json`
   - `https://<your-domain>.vercel.app/api/a2a/health`

## 배포 검증 예시
```bash
curl -sS https://<your-domain>.vercel.app/.well-known/agent.json | jq .
curl -sS https://<your-domain>.vercel.app/api/a2a/health | jq .
curl -sS -X POST https://<your-domain>.vercel.app/api/a2a/message \
  -H 'content-type: application/json' \
  -d '{"messages":[{"role":"user","content":"엄마에게 고맙다고 전하고 싶어요"}]}' | jq .
```

## A2A 베스트 프랙티스 반영
- **well-known 에이전트 카드 제공**: 표준 진입점 유지
- **OpenAPI 문서 공개**: 외부 연동 용이
- **헬스체크 엔드포인트 제공**: 운영 상태 확인 가능
- **입력 검증**: `zod` 스키마 + 요청 크기 제한
- **가이드 역할 유지**: 법률 확정 자문이 아닌 안내자 역할 명시
