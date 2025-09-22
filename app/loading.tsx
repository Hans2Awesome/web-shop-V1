export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen w-full flex-col gap-12 px-4 pb-16 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 text-center">
        <div className="h-8 w-40 rounded-full bg-muted" />
        <div className="h-10 w-3/4 rounded-full bg-muted" />
        <div className="h-4 w-full rounded-full bg-muted" />
      </div>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="h-10 w-full rounded-full bg-muted" />
            <div className="h-10 w-40 rounded-full bg-muted" />
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-9 w-32 rounded-full bg-muted" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-white p-5">
              <div className="aspect-[4/3] w-full rounded-2xl bg-muted" />
              <div className="h-3 w-1/2 rounded-full bg-muted" />
              <div className="h-5 w-3/4 rounded-full bg-muted" />
              <div className="mt-auto h-10 w-full rounded-full bg-muted" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}