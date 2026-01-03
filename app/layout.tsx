import "./globals.css";

export const metadata = {
  title: "Cubic Exchange — Landing",
  description: "Transfer and Exchange Money With Easy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#07030f] text-white antialiased">{children}</body>
    </html>
  );
}