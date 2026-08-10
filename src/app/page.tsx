"use client";

import { FormEvent, useState } from "react";

type RetrieveResult = string;

const exampleQuestions = [
  "What data sources are available?",
  "Summarize the latest retrieval result.",
  "What should I ask this backend?",
];

export default function Home() {
  const [question, setQuestion] = useState(exampleQuestions[0]);
  const [response, setResponse] = useState<RetrieveResult>("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    setResponse("");

    try {
      const apiResponse = await fetch("/api/v1/retrieve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const responseText = await apiResponse.text();
      const contentType = apiResponse.headers.get("content-type") ?? "";
      const payload = contentType.includes("application/json")
        ? JSON.parse(responseText)
        : responseText;

      if (!apiResponse.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "The retrieve request failed.";

        throw new Error(message);
      }

      setResponse(
        typeof payload === "string" ? payload : JSON.stringify(payload, null, 2),
      );
    } catch (caughtError) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "Unexpected error while calling the retrieve endpoint.";

      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_top,_rgba(255,214,153,0.35),_transparent_35%),linear-gradient(180deg,_#fffdf7_0%,_#f6efe2_100%)] px-6 py-10 text-slate-900 sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8">
        <section className="rounded-[2rem] border border-black/5 bg-white/80 p-8 shadow-[0_24px_80px_rgba(114,84,35,0.12)] backdrop-blur sm:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-700">
            Next.js Retrieval Demo
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Send a question to the existing backend and print the response in the UI.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                This sample posts your question to a local Next.js proxy, which forwards it to
                the backend endpoint at <span className="font-semibold text-slate-900">http://127.0.0.1:8000/api/v1/retrieve</span>.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {exampleQuestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuestion(item)}
                    className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-900 transition hover:border-amber-300 hover:bg-amber-100"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[1.5rem] bg-slate-950 p-6 text-white shadow-2xl">
              <label htmlFor="question" className="text-sm font-medium text-slate-300">
                Question
              </label>
              <textarea
                id="question"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask the retrieval endpoint something useful"
                className="mt-3 min-h-40 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/40"
                required
              />
              <button
                type="submit"
                disabled={isLoading || !question.trim()}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              >
                {isLoading ? "Sending..." : "Call /api/v1/retrieve"}
              </button>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                If the backend is down, the page will show the upstream connection error instead of hanging.
              </p>
            </form>
          </div>
        </section>

        <section className="grid flex-1 gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[1.75rem] border border-black/5 bg-white/70 p-6 shadow-[0_18px_50px_rgba(114,84,35,0.08)]">
            <h2 className="text-lg font-semibold">Request Shape</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The sample sends a JSON payload with a single <strong>question</strong> property.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">
{`POST /api/v1/retrieve
Content-Type: application/json

{
  "question": "What data sources are available?"
}`}
            </pre>
          </div>

          <div className="rounded-[1.75rem] border border-black/5 bg-slate-950 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.24)]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-white">Response</h2>
              {isLoading ? <span className="text-sm text-amber-300">Waiting for backend...</span> : null}
            </div>

            {error ? (
              <div className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm leading-6 text-rose-100">
                {error}
              </div>
            ) : null}

            {!error && !response ? (
              <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 text-sm leading-6 text-slate-400">
                Submit a question to see the raw backend response here.
              </div>
            ) : null}

            {response ? (
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/40 p-5 text-sm leading-6 text-emerald-100">
                {response}
              </pre>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
