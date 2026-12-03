import type { Yaya } from "@/domain/types";

/** Canned first reply shown in the preview chat. Real messaging comes with the backend. */
export function yayaGreeting(yaya: Yaya): string {
  return `Hi po! I'm ${yaya.name.split(" ")[0]}. Thank you for your request. I'll check my schedule and confirm soon. 😊`;
}
