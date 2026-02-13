import { unstable_noStore } from "next/cache";
import { cookies } from "next/headers";
import { AtpAgent } from "@atproto/api";
import type { AtpSessionData } from "@atproto/api";

const SESSION_COOKIE = "bsky_session";

export async function getSession(): Promise<AtpSessionData | null> {
  try {
    unstable_noStore();
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE);
    if (!sessionCookie?.value) return null;
    return JSON.parse(sessionCookie.value) as AtpSessionData;
  } catch {
    // cookies() throws when called outside request scope (e.g. during build)
    return null;
  }
}

export async function setSession(session: AtpSessionData): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/**
 * Returns an authenticated AtpAgent using the session from cookies.
 * Returns null if not logged in (e.g. during build or when session expired).
 */
export async function getAuthenticatedAgent(): Promise<AtpAgent | null> {
  const session = await getSession();
  if (!session) return null;

  const agent = new AtpAgent({ service: "https://bsky.social" });
  await agent.resumeSession(session);
  return agent;
}
