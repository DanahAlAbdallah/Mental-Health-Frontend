import { useEffect, useState } from "react";
import { createSlot, deleteSlot, fetchMySlots } from "../../api/availability";
import type { AvailabilitySlot } from "../../types";
import { addDays, shortDate } from "../../utils/availabilityUtils";

function useAvailability() {
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH AVAILABILITY
  useEffect(() => {
    let active = true;

    fetchMySlots()
      .then((data) => {
        if (active) setSlots(data);
      })
      .catch(() => {
        if (active) setError("We couldn't load your availability.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // CREATE SLOTS
  async function addSlots(
    date: string,
    startTime: string,
    endTime: string,
    weeks: number,
  ): Promise<boolean> {
    setFormError("");
    setSuccess("");
    setSaving(true);

    const dates = Array.from({ length: weeks }, (_, i) => addDays(date, i * 7));

    const working = [...slots];
    const added: AvailabilitySlot[] = [];
    const skipped: string[] = [];

    for (const d of dates) {
      const overlaps = working.some(
        (slot) =>
          slot.date === d &&
          startTime < slot.endTime &&
          endTime > slot.startTime,
      );

      if (overlaps) {
        skipped.push(shortDate(d));
        continue;
      }

      try {
        const created = await createSlot({
          date: d,
          startTime,
          endTime,
        });

        working.push(created);
        added.push(created);
      } catch {
        skipped.push(shortDate(d));
      }
    }

    setSlots(working);
    setSaving(false);

    if (added.length === 0) {
      setFormError(
        skipped.length > 0
          ? `Nothing was added. It overlaps with existing slots on: ${skipped.join(", ")}.`
          : "We couldn't add the slot.",
      );

      return false;
    }

    setSuccess(
      `Added ${added.length} slot${added.length === 1 ? "" : "s"}.` +
        (skipped.length > 0
          ? ` Skipped (overlap or error): ${skipped.join(", ")}.`
          : ""),
    );

    return true;
  }

  // DELETE SLOT
  async function removeSlot(id: string) {
    setError("");

    try {
      await deleteSlot(id);
      setSlots((prev) => prev.filter((slot) => slot.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "We couldn't delete the slot",
      );
    }
  }

  return {
    slots,
    loading,
    saving,
    error,
    formError,
    success,
    setFormError,
    setSuccess,
    addSlots,
    removeSlot,
  };
}

export default useAvailability;
