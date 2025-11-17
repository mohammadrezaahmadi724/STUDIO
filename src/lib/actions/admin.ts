"use server";

import { revalidatePath } from "next/cache";
import { UserRole } from "../types";

export async function updateUserRole(userId: string, role: UserRole) {
  // In a real app, you would update the user in your database.
  // For this demo, we'll just simulate a successful update.
  console.log(`Updating user ${userId} to role ${role}`);

  if (!userId || !role) {
    return { success: false, error: "Invalid user ID or role." };
  }

  // Simulate a delay
  await new Promise((res) => setTimeout(res, 500));

  revalidatePath("/admin/users");
  return { success: true };
}
