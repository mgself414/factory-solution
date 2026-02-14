import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "박스 공장 이슈 솔루션",
  description: "생산성·비용·품질 3축으로 박스 공장 이슈를 분류하고 솔루션을 찾는 현장형 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">FS</div>
              <div className="leading-tight">
                <strong className="text-sm">공장 솔루션</strong>
                <span className="text-xs text-gray-500 block">Factory Solution</span>
              </div>
            </Link>

            <nav className="flex gap-4 text-sm">
              <Link href="/" className="text-gray-600 hover:text-gray-900">홈</Link>
              <Link href="/issues" className="text-gray-600 hover:text-gray-900">전체 이슈</Link>
              <Link href="/solutions" className="text-gray-600 hover:text-gray-900">솔루션</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">{children}</main>

        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
            <p>&copy; 2026 다이소코리아. 박스 공장 이슈 솔루션 플랫폼.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
