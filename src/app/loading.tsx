import Loading from "../components/Loading";

export default function LoadingPage() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-8">
      <div className="h-16 bg-gray-150/40 dark:bg-slate-800/20 rounded-2xl animate-pulse w-full" />
      <Loading type="list" count={8} />
    </div>
  );
}
