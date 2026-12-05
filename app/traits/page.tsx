import type { Metadata } from "next";
import { Traits } from "@/components/Traits";

export const metadata: Metadata = {
  title: "Traits",
  description: "好奇心・過集中・挑戦・自作で克服という4つの特性と、それを裏づけるエピソード。",
};

export default function TraitsPage() {
  return <Traits />;
}
