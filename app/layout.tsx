import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "열린교회 - 함께하는 믿음의 공동체",
  description: "서울시 도봉구에 위치한 열린교회입니다. 예배, 설교, 교회 소식을 확인하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
