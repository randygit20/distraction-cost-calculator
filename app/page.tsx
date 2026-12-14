
"use client";

import { useState } from "react";

export default function Home() {
  const [hours, setHours] = useState(2);
  const [days, setDays] = useState(5);
  const [hourlyValue, setHourlyValue] = useState(0);

  const weeklyLoss = hours * days;
  const monthlyLoss = weeklyLoss * 4.33;
  const yearlyLoss = weeklyLoss * 52;
  const annualValue = yearlyLoss * hourlyValue;

  return (
    <main className="min-h-screen bg-[#030F1A] text-[#F4F7FA]">
      {/* NAVIGATION */}
      <header className="mx-auto max-w-7xl px-6">
        <nav className="flex items-center justify-between border-b border-white/10 py-6">
          <a href="#" className="text-2xl font-black tracking-tight">
            RECLAIM<span className="text-[#A16AE8]">.</span>
          </a>

          <div className="hidden items-center gap-10 text-sm text-[#A7B6C5] md:flex">
            <a href="#" className="text-white">Home</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#calculator" className="transition hover:text-white">Calculator</a>
            <a href="#how-it-works" className="button button-outline">
              How It Works
            </a>
          </div>

          <a
            href="#calculator"
            className="rounded-xl bg-[#7040A5] px-5 py-3 text-sm font-semibold transition hover:bg-[#8B5CF6]"
          >
            Calculate Your Loss ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-16 overflow-hidden px-6 py-24 md:grid-cols-2 md:py-32">
        <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="relative z-10">
          <div className="mb-8 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#C4A0FF]">
            <span className="h-2 w-2 rounded-full bg-[#A16AE8]" />
            THE RECLAIM DISTRACTION CALCULATOR
          </div>

          <h1 className="text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
            What is distraction
            <span className="block text-[#A16AE8]">
              really costing you?
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#A7B6C5]">
            The minutes you lose scrolling, procrastinating and
            switching tasks add up. Discover how much time slips
            away each week — and what you could do with it instead.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#calculator"
              className="rounded-xl bg-[#7040A5] px-7 py-4 font-semibold transition hover:bg-[#8B5CF6]"
            >
              Calculate My Distraction Cost
              <span className="ml-3">→</span>
            </a>

            <a
              href="#how-it-works"
              className="rounded-xl border border-purple-400/40 px-7 py-4 font-semibold text-purple-200 transition hover:border-purple-300 hover:bg-purple-500/10"
            >
              How It Works ↓
            </a>
          </div>

          <p className="mt-5 text-sm text-[#718397]">
            Free · No sign-up required
          </p>
        </div>

        {/* VISUAL */}
        <div className="relative flex min-h-[380px] items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full border border-purple-400/20" />
          <div className="absolute h-64 w-64 rotate-45 rounded-full border border-purple-400/20" />
          <div className="absolute h-72 w-72 -rotate-12 rounded-full border border-purple-400/10" />

          <div className="relative flex h-56 w-56 flex-col items-center justify-center rounded-[42%] border border-purple-300/30 bg-gradient-to-br from-[#9B68D2] via-[#552D83] to-[#241239] shadow-[0_0_100px_rgba(124,58,237,0.25)]">
            <span className="text-xs tracking-[0.25em] text-purple-100">
              LOST TIME
            </span>
            <span className="mt-3 text-6xl font-black text-white">?</span>
            <span className="mt-3 text-sm text-purple-100">
              Opportunity cost
            </span>
          </div>

          <div className="absolute left-0 top-10 rounded-full border border-white/10 bg-[#0B1B2A] px-5 py-3 text-xs tracking-widest text-purple-200">
            ATTENTION
          </div>
          <div className="absolute right-0 bottom-8 rounded-full border border-white/10 bg-[#0B1B2A] px-5 py-3 text-xs tracking-widest text-purple-200">
            OPPORTUNITY
          </div>
          <div className="absolute bottom-0 left-12 rounded-full border border-white/10 bg-[#0B1B2A] px-5 py-3 text-xs tracking-widest text-purple-200">
            TIME
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-8 border-y border-white/10 bg-[#0B1B2A] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#A16AE8]">
              UNDERSTAND YOUR RESULTS
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              How the Distraction Cost Calculator works
            </h2>

            <p className="mt-5 leading-8 text-[#A7B6C5]">
              The calculator estimates how much productive time
              you lose to everyday distractions and what that time
              could be worth if redirected towards meaningful work.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#102536] p-7">
              <span className="text-sm font-bold text-[#A16AE8]">01</span>
              <h3 className="mt-4 text-xl font-bold">
                Enter your estimates
              </h3>
              <p className="mt-3 leading-7 text-[#A7B6C5]">
                Tell us how much time you lose to distractions each
                day and how many days per week it happens.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#102536] p-7">
              <span className="text-sm font-bold text-[#A16AE8]">02</span>
              <h3 className="mt-4 text-xl font-bold">
                Set your hourly value
              </h3>
              <p className="mt-3 leading-7 text-[#A7B6C5]">
                Enter what you estimate one productive hour is
                worth to you in USD. This could be based on your
                work, skills, freelance rate or personal earning goals.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#102536] p-7">
              <span className="text-sm font-bold text-[#A16AE8]">03</span>
              <h3 className="mt-4 text-xl font-bold">
                See your results
              </h3>
              <p className="mt-3 leading-7 text-[#A7B6C5]">
                We'll estimate your weekly, monthly and yearly
                time loss, alongside the potential financial value
                of those hours.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#241239] to-[#102536] p-8 md:p-10">
            <h3 className="text-2xl font-bold">
              What does the result actually mean?
            </h3>

            <p className="mt-4 leading-8 text-[#C5B8D5]">
              Your financial figure is an estimate of opportunity
              cost, not money you've literally lost or a guaranteed
              amount you could earn. It represents the potential
              value of time that could have been spent learning,
              working, building skills or pursuing opportunities.
            </p>

            <p className="mt-6 font-semibold text-white">
              The takeaway: Your time has value. Understanding
              what distraction costs you is the first step towards
              taking it back.
            </p>
          </div>

          <div className="mt-10 text-center">
            <a
              href="#calculator"
              className="inline-flex rounded-xl bg-[#7040A5] px-7 py-4 font-semibold transition hover:bg-[#8B5CF6]"
            >
              Calculate My Distraction Cost →
            </a>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section
        id="calculator"
        className="scroll-mt-8 border-y border-white/10 bg-[#071522] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#A16AE8]">
              YOUR PERSONAL BREAKDOWN
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              Put a number on your distraction.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-[#A7B6C5]">
              Estimate how much time you lose to distractions
              during a typical week.
            </p>
          </div>

         <div>
  <p className="mx-auto mt-5 max-w-2xl text-[#A7B6C5]">
    <strong>Move the slider left or right</strong> to estimate how many hours
    you spend distracted each day. Then select how many days per week this
    happens. Adjust both until the numbers reflect your usual habits.
  </p>
</div>

          <div className="grid gap-8 rounded-3xl border border-white/10 bg-[#0B1B2A] p-8 md:grid-cols-2 md:p-12">
            <div className="space-y-10">
              <div>
                <div className="mb-5 flex justify-between gap-4">
                  <label htmlFor="hours" className="font-medium">
                    Hours lost per day
                  </label>
                  <span className="font-bold text-[#B794F6]">
                    {hours} {hours === 1 ? "hour" : "hours"}
                  </span>
                </div>

                <input
                  id="hours"
                  type="range"
                  min="0"
                  max="12"
                  step="0.5"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-[#8B5CF6]"
                />

                <div className="mt-2 flex justify-between text-xs text-[#718397]">
                  <span>0 hours</span>
                  <span>12 hours</span>
                </div>
              </div>

              <div>
                <div className="mb-5 flex justify-between gap-4">
                  <label htmlFor="days" className="font-medium">
                    Days per week
                  </label>
                  <span className="font-bold text-[#B794F6]">
                    {days} days
                  </span>
                </div>

                <input
                  id="days"
                  type="range"
                  min="1"
                  max="7"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-[#8B5CF6]"
                />

                <div className="mt-2 flex justify-between text-xs text-[#718397]">
                  <span>1 day</span>
                  <span>7 days</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="hourlyValue"
                  className="mb-3 block font-medium"
                >
                  Estimated value of one productive hour ($)
                  <span className="ml-2 text-xs text-[#718397]">
                    Optional
                  </span>
                </label>

                <input
                  id="hourlyValue"
                  type="number"
                  min="0"
                  value={hourlyValue || ""}
                  onChange={(e) =>
                    setHourlyValue(Math.max(0, Number(e.target.value)))
                  }
                  placeholder="e.g. 20"
                  className="w-full rounded-xl border border-white/10 bg-[#122638] px-5 py-4 text-white outline-none transition placeholder:text-[#718397] focus:border-purple-400"
                />

                <p className="mt-2 text-xs leading-5 text-[#718397]">
                  This is an illustrative estimate, not money
                  necessarily earned or lost.
                </p>
              </div>
            </div>

            {/* RESULTS */}
            <div className="flex flex-col justify-center rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#241239] to-[#0B1B2A] p-8">
              <p className="text-sm text-purple-200">
                Your estimated distraction cost
              </p>

              <p className="mt-4 text-6xl font-black text-[#C4B5FD]">
                {weeklyLoss}
              </p>

              <p className="mt-2 text-[#A7B6C5]">
                hours lost every week
              </p>

              <div className="my-8 h-px bg-white/10" />

              <div className="flex justify-between py-2">
                <span className="text-sm text-[#A7B6C5]">Monthly</span>
                <span className="font-semibold">
                  {monthlyLoss.toFixed(1)} hours
                </span>
              </div>

              <div className="flex justify-between py-2">
                <span className="text-sm text-[#A7B6C5]">Yearly</span>
                <span className="font-semibold">
                  {yearlyLoss} hours
                </span>
              </div>

              {hourlyValue > 0 && (
                <div className="mt-6 rounded-xl bg-amber-400/10 p-5">
                  <p className="text-xs text-amber-200">
                    Illustrative annual opportunity value
                  </p>
                  <p className="mt-2 text-2xl font-bold text-amber-300">
                    ${annualValue.toLocaleString("en-US", {
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
              )}

              <p className="mt-8 text-xs leading-5 text-[#718397]">
                Estimates assume a consistent pattern throughout
                the year. Actual distraction varies.
              </p>
            </div>
          </div>

          {/* CALCULATION BREAKDOWN */}
          <details className="mt-8 rounded-2xl border border-white/10 bg-[#0B1B2A] p-6">
            <summary className="cursor-pointer font-semibold text-purple-200">
              How we calculate your results
            </summary>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[#A7B6C5]">
              <p>Weekly time lost = Daily distraction hours × days per week.</p>
              <p>Monthly time lost = Weekly hours × 4.33.</p>
              <p>Yearly time lost = Weekly hours × 52.</p>
              <p>Estimated annual opportunity value = Yearly hours × hourly value.</p>
            </div>
          </details>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#A16AE8]">
              A DIFFERENT PERSPECTIVE
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              Your time is being spent.
              <span className="block text-[#A16AE8]">
                Is it being invested?
              </span>
            </h2>
          </div>

          <div className="space-y-5 text-lg leading-8 text-[#A7B6C5]">
            <p>
              Distraction isn't always obvious. A few minutes here,
              an unfinished task there, another hour scrolling.
            </p>
            <p>
              Over time, those small interruptions can consume
              hours that could have gone toward learning,
              building, working or resting intentionally.
            </p>
            <p className="text-white">
              Awareness is the first step toward reclaiming them.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-purple-400/20 bg-gradient-to-r from-[#241239] via-[#17142C] to-[#0B1B2A] p-8 md:p-14">
          <p className="text-sm font-semibold tracking-widest text-purple-200">
            READY TO RECLAIM YOUR FOCUS?
          </p>

          <h3 className="mt-5 max-w-2xl text-3xl font-bold md:text-5xl">
            Understanding the cost is one thing.
            Changing the pattern is another.
          </h3>

          <p className="mt-5 max-w-xl leading-7 text-[#A7B6C5]">
            Discover your focus profile and explore practical
            strategies for building a more intentional relationship
            with your attention.
          </p>

          <a
            href="https://focus-profile-diagnostic-e78r.vercel.app/"
            className="mt-8 inline-flex rounded-xl bg-[#7040A5] px-7 py-4 font-semibold transition hover:bg-[#8B5CF6]"
          >
            Discover Your Focus Profile →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#718397] md:flex-row">
          <p>
            <span className="font-black text-white">
              RECLAIM<span className="text-[#A16AE8]">.</span>
            </span>{" "}
            Reclaim your attention. Reclaim your time.
          </p>
          <p>© 2026 RECLAIM. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
