import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NudgeBite — Smart Food Decision Coach",
  description: "A context-aware decision engine that intercepts unhealthy meal cravings and nudges you toward realistic, healthier alternatives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col relative" style={{ background: '#050508' }}>
        {/* Ambient orbs */}
        <div className="orb" style={{ width: '500px', height: '500px', background: '#8b5cf6', top: '-15%', left: '-10%' }} />
        <div className="orb" style={{ width: '400px', height: '400px', background: '#3b82f6', top: '55%', right: '-15%', animationDelay: '3s' }} />
        <div className="orb" style={{ width: '350px', height: '350px', background: '#10b981', bottom: '-10%', left: '25%', animationDelay: '6s' }} />
        
        <div className="relative flex-1 flex flex-col" style={{ zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
