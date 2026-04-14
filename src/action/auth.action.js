"use server";

import { signIn } from "@/auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function loginAction(data) {
  console.log("data in action: ", data);
  const { email, password } = data;
  console.log("This is email", email);
  try {
    const res = await signIn("Credentials", {
      email,
      password,
      redirectTo: "/",
    });
    if (res && res.error) {
      throw new Error("Error");
    }
    console.log("res from server: ", res);
    return res;
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
  }
}
