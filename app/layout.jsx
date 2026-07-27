import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata = {
  title: "Lumina Academy | Elevate Your Craft",
  description:
    "The premium destination for aspiring digital artists and content professionals. Master cinematography, podcasting, and digital storytelling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-on-background antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
