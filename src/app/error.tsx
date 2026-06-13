"use client";

import { useEffect } from "react";
import ErrorMessage from "../components/ErrorMessage";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundaryPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("ErrorBoundary caught an exception:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <ErrorMessage
        message={error?.message || "An unexpected dynamic compilation error occurred."}
        onRetry={reset}
      />
    </div>
  );
}
