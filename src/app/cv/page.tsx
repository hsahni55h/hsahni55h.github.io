import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cv } from "@/components/sections/cv";
import "./cv.css";

// CMU Serif (Computer Modern Unicode, SIL OFL, see fonts/OFL.txt), subset to Latin.
const cvSerif = localFont({
  src: [
    { path: "./fonts/cmu-serif-500-roman.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cmu-serif-500-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cmu-serif-700-roman.woff2", weight: "700", style: "normal" },
    { path: "./fonts/cmu-serif-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-cv",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CV",
  description: "One-page CV of Himanshu Sahni, Data Scientist and AI Engineer, with a downloadable PDF.",
};

export default function CvPage() {
  return <Cv fontClassName={cvSerif.variable} />;
}
