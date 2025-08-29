import { Poppins } from "next/font/google";

import "./globals.scss";
import { Layout } from "@/component";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        cz-shortcut-listen="true"
        className={`${poppins.variable} antialiased font-poppins`}
      >
        <Layout.MainLayout>{children}</Layout.MainLayout>
      </body>
    </html>
  );
}

