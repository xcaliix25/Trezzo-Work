// TM_WORK_NOTIFICATIONS_API_V1
async function parseJson(res) {
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = json?.message || json?.error?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json;
}

export async function listWorkNotifications({ unread = false, limit = 30 } = {}) {
  const params = new URLSearchParams();
  if (unread) params.set("unread", "true");
  params.set("limit", String(limit || 30));

  const res = await fetch(`/api/work/notifications/me?${params.toString()}`, {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  return parseJson(res);
}

export async function markWorkNotificationRead(id) {
  const res = await fetch(`/api/work/notifications/${encodeURIComponent(String(id))}/read`, {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  return parseJson(res);
}

export async function markAllWorkNotificationsRead() {
  const res = await fetch("/api/work/notifications/read-all", {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  return parseJson(res);
}
