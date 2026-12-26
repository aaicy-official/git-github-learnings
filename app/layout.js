import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Git & GitHub Studio | Ahmed's CodeWithHarry Playbook",
  description:
    "Clean white-gray Git & GitHub lesson workbench and interactive simulator built for Ahmed while following CodeWithHarry's latest Git & GitHub course.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4F5F7] text-[#111827] font-sans">
        {children}
      </body>
    </html>
  );
}
