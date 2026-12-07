import { useEffect, useState } from "react";
import { fetchMySessions, updateSessionStatus } from "../../api/sessions";
import { fetchTherapistSlots } from "../../api/availability";
import { fetchMyArticles } from "../../api/articles";
import type { Article, AvailabilitySlot, Session } from "../../types";

function useOverview(userId: string | undefined) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  // LOAD DASHBOARD DATA
  useEffect(() => {
    if (!userId) return;

    let active = true;

    Promise.all([
      fetchMySessions(),
      fetchTherapistSlots(userId),
      fetchMyArticles(),
    ])
      .then(([sessionsData, slotsData, articlesData]) => {
        if (!active) return;

        setSessions(sessionsData);
        setSlots(slotsData);
        setArticles(articlesData);
      })
      .catch(() => {
        if (active) {
          setError("We couldn't load your dashboard data.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  // CONFIRM OR DECLINE A SESSION
  async function respond(id: string, status: "confirmed" | "rejected") {
    setError("");
    setBusyId(id);

    try {
      const updated = await updateSessionStatus(id, status);

      setSessions((prev) =>
        prev.map((session) =>
          session.id === id ? { ...session, ...updated } : session,
        ),
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "We couldn't update the session.",
      );
    } finally {
      setBusyId(null);
    }
  }

  return {
    sessions,
    slots,
    articles,
    loading,
    error,
    busyId,
    respond,
  };
}

export default useOverview;
