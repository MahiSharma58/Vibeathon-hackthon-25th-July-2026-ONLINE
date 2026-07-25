import Link from "next/link";

export default function NotFound() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-[#f8f5ef] px-6 dark:bg-[#0b0d12]">
			<div className="glass max-w-md rounded-[32px] border border-white/60 p-8 text-center shadow-[0_24px_80px_rgba(15,23,42,0.1)] dark:border-white/10">
				<p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">RestaurantOS</p>
				<h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Page not found</h1>
				<p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
					The page you tried to open does not exist. Return to the landing page to continue exploring RestaurantOS.
				</p>
				<Link
					href="/"
					className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-slate-950"
				>
					Back to home
				</Link>
			</div>
		</main>
	);
}
