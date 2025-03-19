import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Comment Remover',
  description: 'Easily remove comments from code and text.',
  generator: 'v0.dev',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <head>
        <meta charSet="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <link rel="stylesheet" href="./globals.css"/>
        <link rel="icon" href="https://img.icons8.com/ios-filled/50/laptop-coding.png" type="image/x-icon"/>
        <meta name="description"
              content="Easily remove comments from JavaScript, Python, C++, and other programming languages. Try now!"/>
        <meta name="google-adsense-account" content="ca-pub-8813104713152167"/>
        <script async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8813104713152167"
                crossOrigin="anonymous"></script>
    </head>
    <body>

    <main>{children}</main>

    </body>
    </html>
  );
}
