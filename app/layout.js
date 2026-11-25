import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: { default: "ThinkTank", template: "%s | ThinkTank" },
  description: "Simple, practical study habits for students.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">© 2026 ThinkTank • IT415 Individual Activity</footer>
      </body>
    </html>
  );
}
