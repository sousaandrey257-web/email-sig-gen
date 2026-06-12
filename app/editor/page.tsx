import type { Metadata } from "next";
import SignatureEditor from "@/components/SignatureEditor";

export const metadata: Metadata = {
  title: "Signature Editor — SignaturePro",
  description: "Create your professional email signature for free.",
};

export default function EditorPage() {
  return <SignatureEditor isPro={false} />;
}
