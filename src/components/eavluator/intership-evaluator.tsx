"use client";

import { useState } from "react";

import { useRef } from "react";

import { evaluateInternship } from "@/lib/scoring";

import ResultCard from "./result-card";

export default function InternshipEvaluator() {
  const [loading, setLoading] = useState(false);

  const [domainError, setDomainError] = useState("");

  const [domain, setDomain] = useState("");

  const [stipend, setStipend] = useState(15000);

  const [duration, setDuration] = useState("3 Months");

  const [companyType, setCompanyType] = useState("Startup");

  const [workMode, setWorkMode] = useState("Remote");

  const [learning, setLearning] = useState(5);

  const [interest, setInterest] = useState(5);

  const [weeklyCommitment, setWeeklyCommitment] = useState("10 Hours");

  const [result, setResult] = useState<any>(null);

  const domainRef = useRef<HTMLInputElement>(null);

  function handleEvaluate() {
    if (!domain.trim()) {
      setDomainError("Internship domain is required.");

      return;
    }

    if (!domain.trim()) {
      setDomainError("Internship domain is required.");

      domainRef.current?.focus();

      return;
    }

    setDomainError("");

    setLoading(true);

    setTimeout(() => {
      const output = evaluateInternship({
        stipend,
        learning,
        interest,
        companyType,
        workMode,
      });

      setResult(output);

      setLoading(false);
    }, 600);
  }
  return (
    <section id="evaluator" className="mx-auto max-w-7xl px-6 pb-10">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        {/* Heading */}

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-violet-400">
            INTERNSHIP EVALUATOR
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Evaluate Before You Apply
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Enter internship details and receive data-driven recommendations.
          </p>
        </div>

        {/* Form */}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Domain */}

          <div>
            <label className="mb-2 block">Internship Domain</label>

            <input
              ref={domainRef}
              value={domain}
              onChange={(e) => {
                setDomain(e.target.value);

                if (e.target.value.trim()) {
                  setDomainError("");
                }
              }}
              className={`
    w-full
    rounded-xl
    border
    bg-[#0B1120]
    p-3
    transition-all
    duration-300

    ${
      domainError ? "border-red-500" : "border-white/10 focus:border-violet-500"
    }
  `}
              placeholder="e.g. Frontend Development, AI/ML, Cybersecurity"
            />
            {domainError && (
              <p
                className="
    mt-2

    text-sm

    text-red-400
    "
              >
                {domainError}
              </p>
            )}
          </div>

          {/* Stipend */}

          <div>
            <label className="mb-2 block">Monthly Stipend</label>

            <input
              type="number"
              value={stipend}
              onChange={(e) => setStipend(Number(e.target.value))}
              className="w-full rounded-xl border border-white/10 bg-[#0B1120] p-3"
            />
          </div>

          {/* Duration */}

          <div>
            <label className="mb-2 block">Duration</label>

            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0B1120] p-3"
            >
              <option>1 Month</option>

              <option>3 Months</option>

              <option>6 Months</option>
            </select>
          </div>

          {/* Company */}

          <div>
            <label className="mb-2 block">Company Type</label>

            <select
              value={companyType}
              onChange={(e) => setCompanyType(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0B1120] p-3"
            >
              <option>Startup</option>

              <option>Mid-size</option>

              <option>MNC</option>
            </select>
          </div>

          {/* Work Mode */}

          <div>
            <label className="mb-2 block">Work Mode</label>

            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0B1120] p-3"
            >
              <option>Remote</option>

              <option>Hybrid</option>

              <option>Onsite</option>
            </select>
          </div>

          {/* Weekly Commitment */}

          <div>
            <label className="mb-2 block">Weekly Commitment</label>

            <select
              value={weeklyCommitment}
              onChange={(e) => setWeeklyCommitment(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0B1120] p-3"
            >
              <option>5 Hours</option>

              <option>10 Hours</option>

              <option>15 Hours</option>

              <option>20+ Hours</option>
            </select>
          </div>
        </div>

        {/* Learning */}

        <div className="mt-8">
          <label className="mb-3 block">Learning Opportunity</label>

          <div className="flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={10}
              value={learning}
              onChange={(e) => setLearning(Number(e.target.value))}
              className="w-full"
            />

            <span>{learning}</span>
          </div>
        </div>

        {/* Interest */}

        <div className="mt-8">
          <label className="mb-3 block">Interest Level</label>

          <div className="flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={10}
              value={interest}
              onChange={(e) => setInterest(Number(e.target.value))}
              className="w-full"
            />

            <span>{interest}</span>
          </div>
        </div>

        {/* Button */}

        <button
          onClick={handleEvaluate}
          disabled={loading}
          className="
          mt-10

          rounded-xl

          bg-violet-600

          px-8

          py-3

          font-semibold

          transition-all

          duration-300

          hover:scale-105

          hover:bg-violet-700

          disabled:cursor-not-allowed

          disabled:opacity-70
          "
        >
          {loading ? "Evaluating..." : "Evaluate Internship"}
        </button>

        {/* Result */}

        {result && <ResultCard result={result} />}
      </div>
    </section>
  );
}
