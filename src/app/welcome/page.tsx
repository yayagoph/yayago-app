import type { Metadata } from "next";
import { WelcomeSlides } from "./WelcomeSlides";

export const metadata: Metadata = { title: "Welcome" };

export default function WelcomePage() {
  return <WelcomeSlides />;
}
