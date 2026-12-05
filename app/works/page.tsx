import type { Metadata } from "next";
import { Works } from "@/components/Works";

export const metadata: Metadata = {
  title: "Selected Works",
  description: "企業プロジェクトから授業・個人制作まで、課題の発端と工夫を添えた制作実績。",
};

export default function WorksPage() {
  return <Works />;
}
