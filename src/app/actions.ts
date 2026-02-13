"use server";

import { redirect } from "next/navigation";
import { AtpAgent } from "@atproto/api";
import type { AtpSessionData } from "@atproto/api";
import { setSession } from "~/lib/session";

export async function loginAction(
  _prev: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string } | null> {
  const handle = formData.get("handle")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!handle || !password) {
    return { error: "Handle and password are required" };
  }

  try {
    const agent = new AtpAgent({ service: "https://bsky.social" });
    const { data } = await agent.login({ identifier: handle, password });
    await setSession(data as AtpSessionData);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Login failed";
    return { error: message };
  }

  redirect("/feed");
}

export async function logoutAction() {
  const { clearSession } = await import("~/lib/session");
  await clearSession();
  redirect("/");
}
