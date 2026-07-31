import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hair Salon Lino｜恵比寿の小さな美容室",
  description: "暮らしに寄り添う、恵比寿のプライベートヘアサロン。丁寧なカウンセリングと、毎日扱いやすいスタイルをご提案します。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
