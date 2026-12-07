import type { Session } from "../types";

// A SESSION IS OVER WHEN ITS END TIME HAS PASSED
export function hasEnded(session: Session): boolean {
  return new Date(`${session.date}T${session.endTime}:00`) < new Date();
}

export function sortKey(session: Session): string {
  return `${session.date} ${session.startTime}`;
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function statusBadge(session: Session): {
  label: string;
  className: string;
} {
  if (session.status === "pending" && hasEnded(session)) {
    return { label: "Expired", className: "bg-gray-100 text-gray-700" };
  }

  switch (session.status) {
    case "pending":
      return { label: "Pending", className: "bg-amber-100 text-amber-800" };
    case "confirmed":
      return { label: "Confirmed", className: "bg-green-100 text-green-800" };
    case "rejected":
      return { label: "Rejected", className: "bg-red-100 text-red-800" };
    case "cancelled":
      return { label: "Cancelled", className: "bg-gray-100 text-gray-700" };
  }
}
