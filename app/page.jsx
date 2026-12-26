// Arranges the header, illustration, quote and footer.
import { ArrowUpRight } from "lucide-react";
import Quote from "./Quote";
import Visitors from "./Visitors";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh w-[88%] max-w-6xl flex-col">
      <header className="flex items-center gap-5 border-b-2 py-6">
        <span className="text-4xl font-bold tracking-[-.09em]">
          W<span className="text-[#dc481a]">&amp;</span>S
        </span>
        <h1 className="border-l border-ink/35 pl-5 text-xl font-bold tracking-tight">
          Dev Quotes
        </h1>
      </header>
      <main className="grid flex-1 items-center gap-8 py-10 md:grid-cols-[42%_1fr] md:gap-[8%] md:py-16">
        <img
          src="/terminal.svg"
          width="460"
          height="480"
          alt=""
          className="mx-auto w-52 rounded-3xl border-2 shadow-[5px_5px_0] md:w-full"
        />
        <Quote />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 py-6 text-sm font-medium">
        <Visitors />
        <a
          className="flex items-center gap-1 hover:underline"
          href="https://api.chucknorris.io/"
        >
          Chuck Norris API <ArrowUpRight size={16} aria-hidden />
        </a>
      </footer>
    </div>
  );
}
