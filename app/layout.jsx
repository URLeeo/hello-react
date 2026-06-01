import "./globals.css";

export const metadata = {
  title: "The React Store",
  description: "A simple product page built with React and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
