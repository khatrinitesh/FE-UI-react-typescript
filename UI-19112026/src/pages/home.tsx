import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CircleCheck, Code2, Layers3, ShieldCheck, Sparkles, Users, Zap } from "lucide-react";
import { Reveal } from "../components/motion/reveal";
import { Button } from "../components/ui/button";
import { getUsers } from "../services/users";
const features = [
  { icon: Layers3, title: "Thoughtful components", description: "Shared inputs, buttons, validation and layout primitives that stay consistent." },
  { icon: Zap, title: "Built for speed", description: "TanStack Query caching and a lightweight, typed React foundation." },
  { icon: ShieldCheck, title: "Better by default", description: "Accessible states, clear form feedback and reduced-motion support." },
];
export default function Home() {
  const { data: users = [], isPending, isError, refetch } = useQuery({ queryKey: ["users"], queryFn: ({ signal }) => getUsers(signal), staleTime: 60_000 });
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute left-1/2 top-12 size-[540px] -translate-x-1/2 rounded-full bg-violet-100/80 blur-3xl" />
        <div className="container-site relative grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-36">
          <Reveal className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700">
              <Sparkles className="size-4" /> YOUR NEXT GREAT IDEA STARTS HERE
            </span>
            <div className="space-y-6">
              <h1 className="headtitle max-w-2xl">
                A better foundation for <span className="text-violet-600">what's next.</span>
              </h1>
              <p className="desc max-w-xl">A modern React experience, designed with clarity, crafted for performance, and ready to become something extraordinary.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register">
                <Button className="h-13 px-6" arrow>
                  Start building
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" className="h-13 px-6">
                  Let's talk
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 sm:gap-6">
              {["Type-safe", "Reusable", "Accessible"].map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5">
                  <CircleCheck className="size-4 text-emerald-500" />
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-100 to-fuchsia-100 blur-2xl" />
            <div className="surface-card relative overflow-hidden p-5 sm:p-7">
              <div className="mb-7 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="grid size-10 place-items-center rounded-xl bg-violet-100 text-violet-600">
                    <Code2 className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">Your workspace</p>
                    <p className="text-xs text-slate-400">Live integration preview</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">● Connected</span>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">API users</span>
                  <Users className="size-4 text-slate-400" />
                </div>
                {isPending ? (
                  <p className="py-10 text-sm text-slate-500">Loading users…</p>
                ) : isError ? (
                  <div className="py-8 text-sm">
                    Unable to load users.{" "}
                    <button onClick={() => void refetch()} className="font-bold text-violet-700">
                      Try again
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="mt-3 font-display text-4xl font-extrabold tracking-tight">
                      {users.length}
                      <span className="ml-2 text-sm font-medium text-slate-400">users loaded</span>
                    </p>
                    <div className="mt-6 space-y-3">
                      {users.slice(0, 3).map((u, i) => (
                        <div key={u.id} className="flex items-center gap-3 rounded-xl bg-white p-3">
                          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-sm font-extrabold text-violet-700">{u.name.charAt(0)}</div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">{u.name}</p>
                            <p className="truncate text-xs text-slate-400">{u.email}</p>
                          </div>
                          <span className="ml-auto text-xs font-semibold text-slate-400">0{i + 1}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                <span>Source: JSONPlaceholder /users</span>
                <ArrowUpRight className="size-4" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-space">
        <div className="container-site">
          <Reveal className="mb-12 max-w-2xl space-y-4">
            <p className="eyebrow">MADE TO SCALE</p>
            <h2 className="subtitle">Clean foundations. Beautiful possibilities.</h2>
            <p className="desc">Great products start with great basics. Every detail is built to make development easier.</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.07} className="surface-card p-8">
                <div className="mb-7 grid size-13 place-items-center rounded-2xl bg-violet-50 text-violet-600">
                  <f.icon className="size-6" />
                </div>
                <h3 className="mb-3 font-display text-lg font-extrabold">{f.title}</h3>
                <p className="text-sm leading-7 text-slate-500">{f.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="container-site">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-[#211650] px-8 py-14 text-center text-white sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-violet-500/40 blur-3xl" />
            <div className="relative mx-auto max-w-2xl space-y-5">
              <p className="eyebrow !text-violet-300">LET'S GET STARTED</p>
              <h2 className="subtitle">Build something worth sharing.</h2>
              <p className="text-indigo-200">Start with a beautiful baseline and focus on what matters most: your product.</p>
              <Link to="/contact" className="inline-block pt-2">
                <Button className="bg-white text-slate-900 hover:bg-violet-50">
                  Contact us <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
