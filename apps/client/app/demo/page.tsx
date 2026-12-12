export default function DemoPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-semibold">Fable Demo</h1>
      <video
        src="/demo.mp4"
        controls
        playsInline
        preload="metadata"
        className="w-full rounded-xl border"
      />
    </main>
  );
}