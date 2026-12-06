/**
 * Who is signed in, from GET /api/v1/auth/me/. TEMPORARY reader: the response has no schema yet,
 * and the permission list ("permissions") has been requested from Agent B. Until it exists the
 * console says so honestly instead of guessing what the person may do.
 */

export type Access =
  | { status: "ready"; permissions: ReadonlySet<string> }
  | { status: "signed_out" }
  | { status: "not_staff" }
  | { status: "unavailable" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readAccess(data: unknown): Access {
  if (!isRecord(data)) return { status: "unavailable" };
  if (data.is_staff !== true) return { status: "not_staff" };
  if (!Array.isArray(data.permissions)) return { status: "unavailable" };
  const permissions = data.permissions.filter((p): p is string => typeof p === "string");
  return { status: "ready", permissions: new Set(permissions) };
}

export async function fetchStaffAccess(fetchImpl: typeof fetch = fetch): Promise<Access> {
  try {
    const response = await fetchImpl("/api/v1/auth/me/", {
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    });
    if (response.status === 401 || response.status === 403) return { status: "signed_out" };
    if (!response.ok) return { status: "unavailable" };
    return readAccess(await response.json());
  } catch {
    return { status: "unavailable" };
  }
}
