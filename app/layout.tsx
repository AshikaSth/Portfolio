import type { Metadata } from "next";
import { Anton, Archivo, Geist, Newsreader, Open_Sans, Poppins } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--f-archivo", subsets: ["latin"] });
const anton = Anton({ variable: "--f-anton", weight: "400", subsets: ["latin"] });
const poppins = Poppins({ variable: "--f-poppins", weight: ["400", "500", "700"], subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--f-newsreader", subsets: ["latin"] });
const openSans = Open_Sans({ variable: "--f-open", subsets: ["latin"] });
const geist = Geist({ variable: "--f-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ashika Shrestha — Full-Stack Software Engineer",
  description:
    "Full-stack software engineer in Kathmandu. React, TypeScript, Django, Ruby on Rails, AWS. Currently at ODIN Mortgage & Tax.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={[archivo, anton, poppins, newsreader, openSans, geist].map((f) => f.variable).join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
