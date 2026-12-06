import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
 
export const metadata: Metadata = {
  title: "ESARBRI | Innovación para el campo",
  description: "Soluciones agrícolas y bioestimulantes para el crecimiento de tus cultivos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
  lang="es"
  className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
