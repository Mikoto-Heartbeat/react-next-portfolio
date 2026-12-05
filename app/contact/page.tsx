import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "お仕事・共同制作のご相談はこちらから。",
};

export default function ContactPage() {
  return <Contact />;
}
