import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const Kanits = Kanit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "IOT SAU 2026",
  description: "สาขาวิชาวิศวกรรมศาสตร์ คอมพิวเตอร์ มหาวิทยาลัยเอเชียอาคเนย์",
  keywords: ["Iot,SAU,2026,Asia University of Bangladesh,Computer Engineering"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={Kanits.className} 
      >
        {children}
      </body>
    </html>
  );
}
