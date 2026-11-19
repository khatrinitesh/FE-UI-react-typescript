import type { z } from "zod";
import type { contactSchema } from "../lib/validation";
import { api } from "./api";
export type ContactPayload = z.infer<typeof contactSchema>;
export function submitDemoContact(payload: ContactPayload) {
  return api<{ id: number } & ContactPayload>("/posts", { method: "POST", body: JSON.stringify(payload) });
}
