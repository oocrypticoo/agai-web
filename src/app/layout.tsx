import type { Metadata } from "next";
import "./globals.css";
import {
  degular,
  degularBlack,
  degularBold,
  degularMedium,
  degularSemibold,
  degularThin,
} from "./utils/Fonts";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "AGAI",
  description: "AGAI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`antialiased ${degular.variable} ${degularThin.variable} ${degularMedium.variable} ${degularSemibold.variable} ${degularBold.variable} ${degularBlack.variable}`}
      >
        <ThemeProvider attribute={"class"} enableSystem defaultTheme={"light"}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
