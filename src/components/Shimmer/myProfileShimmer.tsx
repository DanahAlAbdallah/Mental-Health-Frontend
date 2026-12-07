function ProfileSkeleton() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl animate-pulse space-y-7">
        {/* HEADER */}
        <div className="space-y-2">
          <div className="h-7 w-36 rounded-lg bg-gray-200" />
          <div className="h-4 w-72 max-w-full rounded-lg bg-gray-200" />
        </div>

        {/* PROFILE CARD */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-20 rounded-md bg-gray-200" />

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-col items-center gap-3">
              <div className="h-20 w-20 rounded-full bg-gray-200" />
              <div className="h-4 w-24 rounded-md bg-gray-200" />
            </div>

            <div className="w-full space-y-3 text-center sm:text-left">
              <div className="mx-auto h-5 w-36 rounded-md bg-gray-200 sm:mx-0" />
              <div className="mx-auto h-4 w-20 rounded-md bg-gray-200 sm:mx-0" />
              <div className="mx-auto h-4 w-48 max-w-full rounded-md bg-gray-200 sm:mx-0" />
            </div>
          </div>
        </section>

        {/* PERSONAL INFORMATION */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-44 rounded-md bg-gray-200" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`space-y-2 ${item === 3 ? "sm:col-span-2" : ""}`}
              >
                <div className="h-4 w-28 rounded-md bg-gray-200" />
                <div className="h-11 w-full rounded-lg bg-gray-200" />
              </div>
            ))}
          </div>
        </section>

        {/* PROFESSIONAL INFORMATION */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm space-y-5">
          <div className="space-y-2">
            <div className="h-5 w-48 rounded-md bg-gray-200" />
            <div className="h-4 w-72 max-w-full rounded-md bg-gray-200" />
          </div>

          {/* BIO */}
          <div className="space-y-2">
            <div className="h-4 w-32 rounded-md bg-gray-200" />
            <div className="h-32 w-full rounded-lg bg-gray-200" />
          </div>

          {/* SPECIALTIES */}
          <div className="space-y-2">
            <div className="h-4 w-24 rounded-md bg-gray-200" />
            <div className="h-11 w-full rounded-lg bg-gray-200" />
          </div>

          {/* OTHER FIELDS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className={`space-y-2 ${item === 5 ? "sm:col-span-2" : ""}`}
              >
                <div className="h-4 w-32 rounded-md bg-gray-200" />
                <div className="h-11 w-full rounded-lg bg-gray-200" />
              </div>
            ))}
          </div>
        </section>

        {/* SAVE BUTTON */}
        <div className="flex justify-end">
          <div className="h-11 w-36 rounded-xl bg-gray-200" />
        </div>
      </div>
    </main>
  );
}

export default ProfileSkeleton;
