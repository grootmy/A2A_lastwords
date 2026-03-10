import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '유언 메이트 유디 (A2A)',
  description: '채팅형 유언 작성 및 공증 가이드 A2A 에이전트'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
