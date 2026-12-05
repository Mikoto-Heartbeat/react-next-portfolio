import type { Metadata } from "next";
import { Skills } from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "制作を通じて身につけてきた言語・フレームワーク・ツール。",
};

export default function SkillsPage() {
  return <Skills />;
}
