import { cookies } from "next/headers";
import type { User } from "./types";

const SESSION_COOKIE_NAME = "panelpro_session";

export async function getCurrentUser(): Promise<User | null> {
  const sessionCookie = cookies().get(SESSION_COOKIE_NAME);

  if (!sessionCookie) {
    return null;
  }

  try {
    const sessionData = JSON.parse(sessionCookie.value);
    // You might want to re-validate the session against your database here
    return sessionData as User;
  } catch (error) {
    console.error("Failed to parse session cookie:", error);
    return null;
  }
}
