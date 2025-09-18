// app/layout.js
import "./globals.css";
import Image from "next/image";
import Link from "next/link";           // import Link

export const metadata = {
  title: "Kalam",
  description: "Temporary store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Header */}
        <header className="site-header">
          <div className="container header-inner">
            <div className="brand">
              <Link href="/" className="brand-link">   {/* wrap logo+text */}
                <Image
                  src="/k_profile_circle.png"
                  alt="Kalam"
                  width={28}
                  height={28}
                  priority
                />
                <span>Kalam</span>
              </Link>
            </div>

            <div className="nav-right">
              <span className="currency">EUR €</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
