import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = { title: "ELD Hub", description: "Driver compliance & HOS management" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
     <body className="bg-slate-50 text-slate-900"><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
