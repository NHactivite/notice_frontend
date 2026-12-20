import Link from "next/link";
import { ArrowRight, Bell, FileText, Search, ShieldCheck, Sparkles } from "lucide-react";
import { getNotices } from "@/lib/api";

const dateLabel = (value?: string) => {
  if (!value) return "Recently added";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Recently added"
    : new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(date);
};

export default async function Home() {
  const notices = await getNotices({ page: 1, limit: 3 }).catch(() => ({
    data: [],
    pagination: { page: 1, limit: 3, total: 0, pages: 0 },
  }));

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#f5f7fa] px-4 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1100px]">
        <section className="flex min-w-0 flex-col rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eaf1f7] text-[#183b56]"><Bell className="h-5 w-5" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#597084]">Sibsagar University</p>
              <p className="text-sm text-slate-500">CampusIQ Notice Desk</p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Notice portal</span>
          </div>

          <div className="mt-8 ">
            <p className="text-sm font-semibold text-[#bb8a24]">NOTICE MANAGEMENT, MADE SIMPLE</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-tight text-[#132d42] sm:text-5xl">University notices, <span className="text-[#bc8b2b]">all in one place.</span></h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Find official announcements, circulars, examination updates and university information. Search in English or Assamese, or ask CampusIQ to find the details for you.</p>
          </div>
{/* 
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href="/notices" className="group flex items-center gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-[#bc8b2b]/50 hover:bg-amber-50/40">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf3f8] text-[#183b56]"><Search className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1"><span className="block font-semibold text-[#17344b]">Browse notices</span><span className="mt-0.5 block text-xs text-slate-500">Search and filter announcements</span></span>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#bc8b2b]" />
            </Link>
            <Link href="/admin/notices" className="group flex items-center gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-[#bc8b2b]/50 hover:bg-amber-50/40">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf3f8] text-[#183b56]"><FileText className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1"><span className="block font-semibold text-[#17344b]">Manage notices</span><span className="mt-0.5 block text-xs text-slate-500">Publish and update university notices</span></span>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#bc8b2b]" />
            </Link>
          </div> */}

          <div className="mt-7 flex items-center justify-between gap-3">
            <div><h2 className="font-semibold text-[#17344b]">Recent notices</h2><p className="mt-0.5 text-xs text-slate-500">The latest published university updates</p></div>
            <Link href="/notices" className="shrink-0 text-sm font-semibold text-[#9a711d] hover:text-[#17344b]">View all <span aria-hidden="true">→</span></Link>
          </div>

          <div className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200 px-4">
            {notices.data.length ? notices.data.map((notice) => (
              <Link href="/notices" key={notice._id} className="group flex items-start gap-3 py-3.5">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500"><FileText className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1"><span className="line-clamp-1 block text-sm font-medium text-slate-800 group-hover:text-[#9a711d]">{notice.title}</span><span className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500"><span className="capitalize">{notice.category}</span><span>·</span><span>{dateLabel(notice.noticeDate || notice.createdAt)}</span></span></span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 group-hover:text-[#bc8b2b]" />
              </Link>
            )) : (
              <p className="py-5 text-sm text-slate-500">No published notices to show right now. Browse the notice board for updates.</p>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" />Official university information</span>
            <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-[#bc8b2b]" />Bilingual AI search</span>
          </div>
        </section>

      </div>
    </main>
  );
}
