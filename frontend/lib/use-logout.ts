"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { authRequest } from "./api";

export function useLogout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);

    try {
      await authRequest<void>("logout", { method: "POST" });
    } finally {
      router.replace("/");
      router.refresh();
      setPending(false);
    }
  }

  return { logout, pending };
}
