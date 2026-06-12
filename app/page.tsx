import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "SignaturePro — Professional Email Signatures in 60 Seconds",
  description:
    "Create a beautiful, professional email signature in seconds. Free templates for Gmail, Outlook, Apple Mail and more.",
};

export default function Home() {
  return <HomeClient />;
}
