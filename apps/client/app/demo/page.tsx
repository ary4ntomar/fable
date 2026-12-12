import Link from "next/link";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
              Fable Demo
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              43-second walkthrough of AI photo and video generation in Fable.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex w-fit items-center rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
          >
            Back to Home
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
          <video
            src="/demo.mp4"
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full bg-black object-contain"
          />
        </div>
      </div>
    </main>
  );
}