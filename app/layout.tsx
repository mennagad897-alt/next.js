// src/app/layout.tsx
import Navbar from "../components/Navbar";
import "./globals.css"; 

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
   <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar/> 
        <main>{children}</main> 
      </body>
    </html>
  );
}