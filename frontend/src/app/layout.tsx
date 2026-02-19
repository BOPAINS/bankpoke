import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bankpoke Dashboard",
  description: "Category trend focused personal finance dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body style={{ fontFamily: "sans-serif", margin: 0, padding: 24 }}>{children}</body>
    </html>
  );
}
