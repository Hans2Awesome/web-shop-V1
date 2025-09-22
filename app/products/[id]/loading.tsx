export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen w-full flex-col gap-12 px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <div className="h-4 w-40 rounded-full bg-muted" />
      </div>

      <section className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="aspect-square w-full rounded-3xl bg-muted" />
        <div className="flex flex-col gap-4">
          <div className="h-4 w-32 rounded-full bg-muted" />
          <div className="h-10 w-3/4 rounded-full bg-muted" />
          <div className="h-6 w-1/3 rounded-full bg-muted" />
          <div className="h-28 w-full rounded-3xl bg-muted" />
          <div className="h-12 w-48 rounded-full bg-muted" />
        </div>
      </section>
    </main>
  );
}