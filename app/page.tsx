'use client';

import { FormEvent, useState } from 'react';
import { firstMessage } from '@/lib/agent';

type Message = { role: 'user' | 'assistant'; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: firstMessage }]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const nextMessages = [...messages, { role: 'user' as const, content: text.trim() }];
    setMessages(nextMessages);
    setText('');
    setLoading(true);

    try {
      const res = await fetch('/api/a2a/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages })
      });
      const data = await res.json();
      if (data?.content) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.content }]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>유언 메이트, 유디(U-D) 🌿</h1>
      <p>
        A2A 호환 유언 작성 에이전트입니다. 에이전트 카드: <code>/.well-known/agent.json</code>
      </p>
      <div className="card">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            <strong>{m.role === 'assistant' ? '유디' : '나'}:</strong>
            <div>{m.content}</div>
          </div>
        ))}
        <form onSubmit={onSubmit} className="row">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="답변을 입력해 주세요" />
          <button type="submit" disabled={loading}>{loading ? '전송 중...' : '보내기'}</button>
        </form>
      </div>
      <p>
        <small>
          안내: 본 서비스는 법률 자문이 아닌 작성 가이드입니다. 최종 효력 확보는 공증 사무소에서 확인해 주세요.
        </small>
      </p>
    </main>
  );
}
