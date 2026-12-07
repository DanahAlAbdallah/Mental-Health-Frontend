function SessionsSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      {/* HEADER */}
      <div className="space-y-2">
        <div className="h-7 w-40 rounded-lg bg-gray-200" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-gray-200" />
      </div>

      {/* TABS */}
      <div className="flex gap-6 border-b border-border pb-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-5 w-20 rounded-md bg-gray-200" />
        ))}
      </div>

      {/* SESSION CARDS */}
      <div className="space-y-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-border bg-white p-5"
          >
            {/* CLIENT AND STATUS */}
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="h-5 w-32 rounded-md bg-gray-200" />
                <div className="h-3 w-24 rounded-md bg-gray-200" />
              </div>

              <div className="h-6 w-20 rounded-full bg-gray-200" />
            </div>

            {/* DATE AND TIME */}
            <div className="mt-5 flex flex-wrap gap-6">
              <div className="h-4 w-44 rounded-md bg-gray-200" />
              <div className="h-4 w-36 rounded-md bg-gray-200" />
            </div>

            {/* ACTIONS */}
            <div className="mt-5 flex gap-2 border-t border-border pt-4">
              <div className="h-9 w-28 rounded-lg bg-gray-200" />
              <div className="h-9 w-20 rounded-lg bg-gray-200" />
              <div className="h-9 w-20 rounded-lg bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SessionsSkeleton;
