import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Nav from "../components/Nav";
import { site } from "../data";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin"] });

export const metadata = {
  title: site.title,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col xl:flex-row">
        <Nav />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex flex-1 flex-col">{children}</main>
          <footer className="border-t border-line py-7">
            <div className="wrap flex flex-col justify-between gap-2 font-mono text-[12px] text-faint md:flex-row">
              <span>{site.footer.left}</span>
              <span>
                <span className="mr-2 inline-block h-[7px] w-[7px] bg-accent" />
                {site.footer.right}
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
