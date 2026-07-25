export default function RootLoading() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-[#f8f5ef] px-6 dark:bg-[#0b0d12]">
			<div className="glass flex items-center gap-3 rounded-full px-5 py-3 text-sm text-slate-700 shadow-[0_20px_60px_rgba(15,23,42,0.08)] dark:text-slate-200">
				<span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
				Loading RestaurantOS
			</div>
		</div>
	);
}
