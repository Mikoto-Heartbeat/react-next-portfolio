import type { Metadata } from "next";
import { Activities } from "@/components/Activities";

export const metadata: Metadata = {
  title: "Activities",
  description: "企業プロジェクト、授業、行事の実行委員や講師として取り組んできた活動。",
};

export default function ActivitiesPage() {
  return <Activities />;
}
