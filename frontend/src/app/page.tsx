import MenuContainer from "@/components/MenuContainer";
import { MenuProvider } from "@/contexts/MenuContext";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <header className="relative bg-gradient-to-r from-neutral-50 to-white border-b border-neutral-200 py-6">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#064e3b"
              strokeWidth={1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-9 w-9 shrink-0"
              aria-hidden="true"
            >
              <path d="M6 21v-8a4 4 0 0 1 -1 -7.938a4 4 0 0 1 7 -3.062a4 4 0 0 1 7 3.062a4 4 0 0 1 -1 7.938v8z" />
              <path d="M6 17h12" />
            </svg>
            <div>
              <h1
                className="text-3xl font-semibold tracking-wide italic text-[#064e3b]"
                style={{ fontFamily: "var(--font-playfair-display)" }}
              >
                Menu Studio
              </h1>
              <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#064e3b] mt-0.5">
                Menu Management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-800/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            API: Connected
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <MenuProvider>
          <MenuContainer />
        </MenuProvider>
      </main>
    </div>
  );
}
