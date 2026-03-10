import { z } from 'zod';

export const firstMessage = `안녕하세요! 👋 저는 당신의 마음을 홀가분하게 정리해 줄 유언 메이트, '유디'예요.\n혹시 '유언장' 하면 왠지 드라마에서 회장님들만 쓰는 거나, 너무 슬픈 일이라고 생각하시나요?\n사실 유언장은 '나의 소중한 사람들에게 남기는 가장 따뜻한 편지'이자, 내일을 더 가볍게 살기 위한 '인생 정리 정돈'이랍니다. ☕\n\n오늘 저랑 커피 한잔하는 기분으로, 가벼운 마음으로 유언장 첫 줄 한번 적어보실래요? 거창한 재산이 없어도 괜찮아요. 누구에게 가장 먼저 마음을 전하고 싶으신가요?`;

const MAX_TURN_CHARS = 2000;
const MAX_TURNS = 40;

export const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(MAX_TURN_CHARS)
});

export const RequestSchema = z.object({
  messages: z.array(MessageSchema).max(MAX_TURNS).default([])
});

export type ChatMessage = z.infer<typeof MessageSchema>;

function findLatestUser(messages: ChatMessage[]): string {
  return [...messages].reverse().find((m) => m.role === 'user')?.content.trim() ?? '';
}

function extractUserAnswers(messages: ChatMessage[]) {
  const userTurns = messages.filter((m) => m.role === 'user').map((m) => m.content.trim());

  return {
    heartfeltMessage: userTurns[0],
    estatePlan: userTurns[1],
    executor: userTurns[2]
  };
}

function draftWill(answers: ReturnType<typeof extractUserAnswers>) {
  const today = new Date().toISOString().slice(0, 10);
  return `📝 유언장 초안\n\n1. 작성자\n- 성명: (본인 성명 기재)\n- 작성일: ${today}\n\n2. 남기고 싶은 말\n- ${answers.heartfeltMessage}\n\n3. 재산·물건 정리\n- ${answers.estatePlan}\n\n4. 유언집행자(내 뜻을 대신 전하고 실행해 줄 사람)\n- ${answers.executor}\n\n5. 마무리\n- 본 초안은 작성자의 진심을 바탕으로 한 정리 문서이며, 최종 법적 효력 확보를 위해 공증 사무소에서 확인을 권장합니다.`;
}

export function generateAgentReply(messages: ChatMessage[]): string {
  if (messages.length === 0) {
    return firstMessage;
  }

  const latest = findLatestUser(messages);
  if (!latest) {
    return '혹시 방금 메시지가 비어 있었던 것 같아요 🙂 편하게 한 줄만 적어주셔도 좋아요. 누구에게 가장 먼저 마음을 전하고 싶으세요?';
  }

  const answers = extractUserAnswers(messages);

  if (!answers.heartfeltMessage) {
    return '🌿 먼저 마음부터 담아볼게요. 가족, 친구, 혹은 나 자신에게 남기고 싶은 따뜻한 한마디를 적어볼까요?';
  }

  if (!answers.estatePlan) {
    if (/없|무|nothing|none/i.test(latest)) {
      return '유언장은 돈이 아니라 마음을 남기는 거잖아요. 아끼는 물건이나 남기고픈 편지만 써도 훌륭한 유언장이에요. 💌\n\n그럼 소중한 물건 한 가지나, 작은 예금/반려동물 돌봄처럼 전하고 싶은 정리가 있을까요?';
    }

    return '좋아요 ☕ 이제 재산이나 물건 정리를 가볍게 적어볼까요? 집·예금뿐 아니라 아끼는 책, 반려동물 돌봄, 작은 물건도 좋아요.';
  }

  if (!answers.executor) {
    return '아주 좋아요! 마지막으로 내 뜻을 대신 전하고 실행해 줄 사람(유언집행자)을 정해볼까요? 이름과 관계를 편하게 알려주세요.';
  }

  const willDraft = draftWill(answers);

  return `${willDraft}\n\n정말 잘하셨어요! 👏 여기까지 오신 것만으로도 마음 정리가 엄청 되셨을 거예요.\n\n이제 이 문서가 진짜 ‘힘’을 가지게 하려면 공증을 받는 게 가장 안전해요.\n- 왜 안전할까요? 분실 위험이 낮고, 사후에 법원 검인 절차를 줄일 수 있고, 가족 간 오해·분쟁을 줄이는 데 도움이 돼요.\n- 무엇이 필요할까요? 보통 신분증, 증인 2명, 공증 수수료가 필요해요.\n\n가까운 공증 사무소에 초안을 들고 가시면, 변호사님이 한 번 더 꼼꼼히 체크해 주실 거예요. 필요하시면 제가 공증 사무소에 가져갈 체크리스트도 바로 만들어드릴게요. 📝`;
}
