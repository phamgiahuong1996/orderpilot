"use client";

import { useEffect, useState } from "react";

const HEALTH_URL = "http://localhost:4000/health";

type HealthState =
  | { kind: "loading" }
  | { kind: "success"; status: string }
  | { kind: "error"; message: string };

function isHealthResponse(data: unknown): data is { status: string } {
  return (
    typeof data === "object" &&
    data !== null &&
    "status" in data &&
    typeof data.status === "string"
  );
}

export default function Home() {
  const [health, setHealth] = useState<HealthState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      try {
        const response = await fetch(HEALTH_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }

        const data: unknown = await response.json();

        if (!isHealthResponse(data)) {
          throw new Error("Unexpected response format");
        }

        setHealth({ kind: "success", status: data.status });
      } catch (error) {
        if (controller.signal.aborted) return;

        const message =
          error instanceof Error ? error.message : "Unknown error";
        setHealth({ kind: "error", message });
      }
    }

    checkHealth();

    return () => controller.abort();
  }, []);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">OrderPilot</h1>

      {health.kind === "loading" && <p>Checking backend...</p>}

      {health.kind === "success" && (
        <p className="text-green-600">Backend: {health.status}</p>
      )}

      {health.kind === "error" && (
        <p role="alert" className="text-red-600">
          Cannot reach backend: {health.message}
        </p>
      )}
    </main>
  );
}
