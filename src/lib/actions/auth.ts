"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sendWelcomeSms } from "../sms";
import { User, UserRole } from "../types";
import { users } from "../data";

const SESSION_COOKIE_NAME = "panelpro_session";

export async function signInWithEmail(data: { email: string; password?: string }) {
  const user = users.find((u) => u.email === data.email);

  if (!user || user.password !== data.password) {
    return { error: "Invalid email or password" };
  }

  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatarId: user.avatarId,
  };

  cookies().set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });

  redirect("/dashboard");
}

export async function signInWithGoogle() {
  // This is a mock of Google OAuth
  // In a real app, you'd use a library like NextAuth.js
  const user = users.find((u) => u.email === "maggie.brown@example.com");

  if (!user) {
    return { error: "Could not sign in with Google." };
  }

  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatarId: user.avatarId,
  };

  cookies().set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/dashboard");
}


export async function signUpWithEmail(data: {
  name: string;
  email: string;
  password?: string;
}) {
  const existingUser = users.find((u) => u.email === data.email);
  if (existingUser) {
    return { error: "User with this email already exists." };
  }

  // In a real app, create the user in the database
  const newUser: User = {
    id: `user-${Date.now()}`,
    name: data.name,
    email: data.email,
    password: data.password,
    role: UserRole.USER,
    avatarId: "avatar4",
    createdAt: new Date(),
  };

  // Mock adding user to DB
  users.push(newUser);

  // Send welcome SMS
  await sendWelcomeSms(newUser.name, '+989120000000'); // Use a placeholder phone number

  // Log the user in
  await signInWithEmail({ email: data.email, password: data.password });
}

export async function signOut() {
  cookies().delete(SESSION_COOKIE_NAME);
  redirect("/login");
}
