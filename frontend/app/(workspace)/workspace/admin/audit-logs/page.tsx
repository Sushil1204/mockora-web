import type { Metadata } from "next";

import { AdminFilterForm, AdminPagination } from "@/components/admin/admin-ui";
import {
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
} from "@/components/ui";
import { formatDateTime } from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminAuditResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Audit logs",
};

export const instant = false;

function buildHref(input: {
  action?: string;
  entityType?: string;
  page?: number;
}) {
  const params = new URLSearchParams();
  if (input.action) params.set("action", input.action);
  if (input.entityType) params.set("entityType", input.entityType);
  if (input.page && input.page > 1) params.set("page", String(input.page));
  const query = params.toString();
  return query
    ? `/workspace/admin/audit-logs?${query}`
    : "/workspace/admin/audit-logs";
}

export default async function AdminAuditLogsPage({
  searchParams,
}: {
  searchParams: Promise<{
    action?: string;
    entityType?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const action = params.action?.trim() ?? "";
  const entityType = params.entityType?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "25" });
  if (action) query.set("action", action);
  if (entityType) query.set("entityType", entityType);

  const response = await fetchServerApi<AdminAuditResponse>(
    `/admin/audit-logs?${query.toString()}`,
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Governance"
        title="Audit logs"
        description="Append-only records of sensitive administrator actions with before and after state. Passwords and tokens are never included."
      />

      <AdminFilterForm
        submitLabel="Filter"
        className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <Field id="audit-action" label="Action">
          <Input
            name="action"
            defaultValue={action}
            placeholder="PRICING_RULE_UPDATED"
          />
        </Field>
        <Field id="audit-entity" label="Entity type">
          <Input
            name="entityType"
            defaultValue={entityType}
            placeholder="BOOKING"
          />
        </Field>
      </AdminFilterForm>

      {!response ? (
        <ErrorState
          title="Audit logs could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.logs.length === 0 ? (
        <EmptyState
          title="No audit entries match these filters"
          description="Try a different action or entity type."
        />
      ) : (
        <div className="space-y-2">
          {response.logs.map((entry) => (
            <Card key={entry.id} className="p-4">
              <details>
                <summary className="cursor-pointer">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      {entry.action.replaceAll("_", " ")}
                    </span>
                    <span className="text-xs text-muted">
                      {formatDateTime(entry.createdAt)}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    {entry.actor?.name ?? "System"} · {entry.entityType}
                    {entry.entityId ? ` · ${entry.entityId.slice(0, 8)}` : ""}
                  </span>
                </summary>
                <div className="mt-3 grid gap-3 border-t border-border pt-3 sm:grid-cols-2">
                  <div>
                    <p className="text-overline font-semibold uppercase text-muted">
                      Before
                    </p>
                    <pre className="mt-1 overflow-x-auto rounded-control bg-surface-muted p-3 text-xs text-foreground">
                      {entry.beforeState
                        ? JSON.stringify(entry.beforeState, null, 2)
                        : "—"}
                    </pre>
                  </div>
                  <div>
                    <p className="text-overline font-semibold uppercase text-muted">
                      After
                    </p>
                    <pre className="mt-1 overflow-x-auto rounded-control bg-surface-muted p-3 text-xs text-foreground">
                      {entry.afterState
                        ? JSON.stringify(entry.afterState, null, 2)
                        : "—"}
                    </pre>
                  </div>
                </div>
              </details>
            </Card>
          ))}
        </div>
      )}

      {response ? (
        <AdminPagination
          page={response.pagination.page}
          totalPages={response.pagination.totalPages}
          total={response.pagination.total}
          label="entries"
          buildHref={(nextPage) =>
            buildHref({ action, entityType, page: nextPage })
          }
        />
      ) : null}
    </div>
  );
}
