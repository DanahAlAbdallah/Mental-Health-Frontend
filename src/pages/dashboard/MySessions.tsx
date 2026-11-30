import { useEffect, useState } from "react";
import { fetchMySessions, updateSessionStatus } from "../../api/sessions";
import type { Session } from "../../types";
import { Link } from "react-router-dom";
import ConfirmModal from "../../components/ConfirmModal";

type Tab = "requests" | "upcoming" | "history";

// A SESSION IS OVER WHEN ITS END TIME HAS PASSED
function hasEnded(session: Session): boolean {
  return new Date(`${session.date}T${session.endTime}:00`) < new Date();
}

function sortKey(session: Session): string {
  return `${session.date} ${session.startTime}`;
}

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function statusBadge(session: Session): { label: string; className: string } {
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

function MySessions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("requests");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<{
    id: string;
    status: "rejected" | "cancelled";
  } | null>(null);

  useEffect(() => {
    let active = true;

    fetchMySessions()
      .then((data) => {
        if (active) setSessions(data);
      })
      .catch(() => {
        if (active) setError("We couldn't load your sessions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function changeStatus(
    id: string,
    status: "confirmed" | "rejected" | "cancelled",
  ): Promise<boolean> {
    setError("");
    setBusyId(id);

    try {
      const updated = await updateSessionStatus(id, status);

      setSessions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...updated } : s)),
      );

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "We couldn't update the session.",
      );
      return false;
    } finally {
      setBusyId(null);
    }
  }

  // SPLIT THE SESSIONS INTO THE THREE TABS
  const requests = sessions
    .filter((s) => s.status === "pending" && !hasEnded(s))
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));

  const upcoming = sessions
    .filter((s) => s.status === "confirmed" && !hasEnded(s))
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));

  const history = sessions
    .filter((s) => !requests.includes(s) && !upcoming.includes(s))
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

  const lists: Record<Tab, Session[]> = { requests, upcoming, history };
  const visible = lists[tab];

  const tabs: { id: Tab; label: string }[] = [
    { id: "requests", label: "Requests" },
    { id: "upcoming", label: "Upcoming" },
    { id: "history", label: "History" },
  ];

  const emptyText: Record<Tab, string> = {
    requests: "No pending requests.",
    upcoming: "No upcoming sessions.",
    history: "No past sessions yet.",
  };

  if (loading) return <p className="text-muted">Loading your sessions...</p>;

  
return (
  <div className="space-y-6">
    {/* HEADER */}
    <div>
      <h1 className="text-2xl font-semibold text-heading">
        My Sessions
      </h1>
      <p className="mt-1 text-sm text-muted">
        Manage your appointments and session requests.
      </p>
    </div>

    {/* ERROR */}
    {error && (
      <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
        {error}
      </p>
    )}

    {/* TABS */}
    <div className="flex gap-6 border-b border-border">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className={`-mb-px border-b-2 px-2 py-3 text-sm font-medium transition ${
            tab === t.id
              ? "border-primary text-primary"
              : "border-transparent text-muted hover:text-heading"
          }`}
        >
          {t.label}
          <span className="ml-2 rounded-full bg-background-soft px-2 py-0.5 text-xs">
            {lists[t.id].length}
          </span>
        </button>
      ))}
    </div>

    {/* SESSION LIST */}
    {visible.length === 0 ? (
      <div className="rounded-xl border border-dashed border-border bg-white p-10 text-center">
        <p className="font-medium text-heading">
          {emptyText[tab]}
        </p>
        <p className="mt-1 text-sm text-muted">
          Your sessions will appear here.
        </p>
      </div>
    ) : (
      <div className="space-y-3">
        {visible.map((session) => {
          const badge = statusBadge(session);
          const busy = busyId === session.id;
          const canCancel =
            !hasEnded(session) &&
            (session.status === "pending" ||
              session.status === "confirmed");

          return (
            <div
              key={session.id}
              className="rounded-xl border border-border bg-white p-5 transition hover:border-primary/40"
            >
              {/* CLIENT AND STATUS */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-heading">
                    {session.patientName ?? "Client"}
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    {session.sessionType === "online"
                      ? "Online session"
                      : "In-person session"}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${badge.className}`}
                >
                  {badge.label}
                </span>
              </div>

              {/* DATE AND TIME */}
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span>
                  <strong className="text-heading">Date:</strong>{" "}
                  {formatDate(session.date)}
                </span>
                <span>
                  <strong className="text-heading">Time:</strong>{" "}
                  {session.startTime} – {session.endTime}
                </span>
              </div>

              {/* ACTIONS */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <Link
                  to={`/dashboard/sessions/${session.id}`}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-heading transition hover:border-primary hover:text-primary"
                >
                  View details
                </Link>

                {session.status === "pending" &&
                  !hasEnded(session) && (
                    <>
                      <button
                        disabled={busy}
                        onClick={() =>
                          changeStatus(session.id, "confirmed")
                        }
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-hover disabled:opacity-50"
                      >
                        {busy ? "Please wait..." : "Confirm"}
                      </button>

                      <button
                        disabled={busy}
                        onClick={() => {
                          setPendingAction({
                            id: session.id,
                            status: "rejected",
                          });
                          setShowConfirmModal(true);
                        }}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        Decline
                      </button>
                    </>
                  )}

                {session.status === "confirmed" && canCancel && (
                  <button
                    disabled={busy}
                    onClick={() => {
                      setPendingAction({
                        id: session.id,
                        status: "cancelled",
                      });
                      setShowConfirmModal(true);
                    }}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    Cancel session
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    )}

    {/* CONFIRMATION MODAL */}
    {showConfirmModal && pendingAction && (
      <ConfirmModal
        title={
          pendingAction.status === "rejected"
            ? "Decline this session?"
            : "Cancel this session?"
        }
        message={
          pendingAction.status === "rejected"
            ? "Are you sure you want to decline this session request?"
            : "Are you sure you want to cancel? The time slot will become available again."
        }
        confirmText={
          pendingAction.status === "rejected"
            ? "Decline session"
            : "Cancel session"
        }
        cancelText="Go back"
        variant="danger"
        isLoading={busyId === pendingAction.id}
        onCancel={() => {
          setShowConfirmModal(false);
          setPendingAction(null);
        }}
        onConfirm={async () => {
          const success = await changeStatus(
            pendingAction.id,
            pendingAction.status,
          );

          if (success) {
            setShowConfirmModal(false);
            setPendingAction(null);
          }
        }}
      />
    )}
  </div>
);

}

export default MySessions;
