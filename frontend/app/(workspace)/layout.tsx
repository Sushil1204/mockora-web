import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { WorkspaceShell } from "@/components/shell/workspace-shell";
import { fetchServerApi, getCurrentUser } from "@/lib/session";
import type { NotificationListResponse } from "@/lib/types";

// Every workspace screen depends on the request session.
export const instant = false;

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Both reads only need the session cookie, so issue them together instead
  // of paying for two sequential round trips before the shell can render.
  const [user, notificationSummary] = await Promise.all([
    getCurrentUser(),
    fetchServerApi<NotificationListResponse>("/notifications?limit=1"),
  ]);

  if (!user) {
    redirect("/login");
  }

  return (
    <WorkspaceShell
      user={user}
      unreadCount={notificationSummary?.unreadCount ?? 0}
    >
      {children}
    </WorkspaceShell>
  );
}
