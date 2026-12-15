import "./globals.css";

export const metadata = { title: "Blogsy", description: "Post anything. Follow everything." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
