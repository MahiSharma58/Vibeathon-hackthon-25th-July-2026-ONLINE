export default function DashboardLoading() {
  return (
    <div className="space-y-4 p-6">
      <div className="h-44 rounded-[32px] bg-slate-200/70 animate-pulse dark:bg-slate-800/60" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-[24px] bg-slate-200/70 animate-pulse dark:bg-slate-800/60" />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="h-80 rounded-[28px] bg-slate-200/70 animate-pulse dark:bg-slate-800/60 xl:col-span-2" />
        <div className="h-80 rounded-[28px] bg-slate-200/70 animate-pulse dark:bg-slate-800/60" />
      </div>
    </div>
  );
}