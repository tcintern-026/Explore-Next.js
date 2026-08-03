export const metadata = {
  title: "About | Next.js Exploration",
};

export default function About() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">About</h1>
      <p className="mt-4 text-neutral-600">
        This page lives at{" "}
        <code className="rounded bg-neutral-100 px-1 py-0.5">
          src/app/about/page.js
        </code>
        . In the App Router, a folder name becomes a URL segment, and the
        <code className="rounded bg-neutral-100 px-1 py-0.5">page.js</code>{" "}
        file inside it becomes that route&apos;s content — so this file is
        automatically served at <code>/about</code>, no route config needed.
      </p>
    </section>
  );
}
