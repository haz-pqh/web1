import React, { useState, useMemo } from 'react';
import {
  Calculator,
  DollarSign,
  Award,
  CheckCircle2,
  HelpCircle,
  TrendingDown,
  Sparkles,
  PieChart,
  Download
} from 'lucide-react';

export const TuitionCalculator: React.FC = () => {
  const [residency, setResidency] = useState<'in-state' | 'out-of-state' | 'international'>('in-state');
  const [housing, setHousing] = useState<'on-campus' | 'off-campus' | 'commuter'>('on-campus');
  const [gpa, setGpa] = useState<number>(3.85);
  const [satScore, setSatScore] = useState<number>(1420);
  const [needBasedAid, setNeedBasedAid] = useState<boolean>(true);

  // Calculation Math
  const tuitionBase = useMemo(() => {
    if (residency === 'in-state') return 18500;
    if (residency === 'out-of-state') return 34800;
    return 38200; // International
  }, [residency]);

  const housingBase = useMemo(() => {
    if (housing === 'on-campus') return 12400;
    if (housing === 'off-campus') return 9500;
    return 1500; // Commuter transport
  }, [housing]);

  const booksAndFees = 1800;

  // Estimated Merit Scholarship
  const meritScholarship = useMemo(() => {
    let grant = 0;
    if (gpa >= 3.85 && satScore >= 1450) {
      grant = 22000; // Dean's Presidential Scholar
    } else if (gpa >= 3.65 && satScore >= 1350) {
      grant = 14000; // Titan Academic Excellence
    } else if (gpa >= 3.4) {
      grant = 8000; // Horizon Merit Grant
    } else if (gpa >= 3.0) {
      grant = 4000;
    }

    if (needBasedAid) {
      grant += 3500; // Pell / Institutional Need Grant
    }

    return Math.min(grant, tuitionBase);
  }, [gpa, satScore, needBasedAid, tuitionBase]);

  const grossCost = tuitionBase + housingBase + booksAndFees;
  const netAnnualCost = Math.max(0, grossCost - meritScholarship);

  return (
    <section id="tuition-calculator-section" className="py-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>82% of AHU Students Receive Merit Aid</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
            Interactive Net Price & Tuition Calculator
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Calculate your estimated annual tuition, living expenses, and merit-based scholarship eligibility in real time.
          </p>
        </div>

        {/* Main Grid: Controls & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form (Left) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              1. Student Academic & Residency Profile
            </h3>

            {/* Residency Radio Buttons */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Residency Status
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'in-state', label: 'In-State ($18.5k)' },
                  { id: 'out-of-state', label: 'Out-of-State' },
                  { id: 'international', label: 'International' },
                ].map((res) => (
                  <button
                    key={res.id}
                    onClick={() => setResidency(res.id as any)}
                    className={`py-3 px-2 rounded-2xl text-xs font-semibold transition-all border ${
                      residency === res.id
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {res.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Housing Option */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Housing & Living Option
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'on-campus', label: 'On-Campus Dorm ($12.4k)' },
                  { id: 'off-campus', label: 'Off-Campus Apt ($9.5k)' },
                  { id: 'commuter', label: 'Commuter Living' },
                ].map((hs) => (
                  <button
                    key={hs.id}
                    onClick={() => setHousing(hs.id as any)}
                    className={`py-3 px-2 rounded-2xl text-xs font-semibold transition-all border ${
                      housing === hs.id
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {hs.label}
                  </button>
                ))}
              </div>
            </div>

            {/* GPA Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Unweighted High School GPA:</span>
                <span className="text-indigo-400 font-bold text-sm">{gpa.toFixed(2)} / 4.0</span>
              </div>
              <input
                type="range"
                min="2.5"
                max="4.0"
                step="0.05"
                value={gpa}
                onChange={(e) => setGpa(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-950 rounded-lg cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>2.50</span>
                <span>3.00</span>
                <span>3.50</span>
                <span>4.00 (Max Merit)</span>
              </div>
            </div>

            {/* SAT/ACT Score Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">SAT Score (Test-Optional):</span>
                <span className="text-amber-400 font-bold text-sm">{satScore} / 1600</span>
              </div>
              <input
                type="range"
                min="1000"
                max="1600"
                step="10"
                value={satScore}
                onChange={(e) => setSatScore(parseInt(e.target.value))}
                className="w-full accent-amber-500 bg-slate-950 rounded-lg cursor-pointer h-2"
              />
            </div>

            {/* Need-based check */}
            <div className="pt-2">
              <label className="flex items-center gap-3 text-xs text-slate-300 cursor-pointer bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <input
                  type="checkbox"
                  checked={needBasedAid}
                  onChange={(e) => setNeedBasedAid(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-700 text-indigo-600 w-4 h-4"
                />
                <span>Include estimated FAFSA Institutional Need-Based Grants (+$3,500)</span>
              </label>
            </div>
          </div>

          {/* Result Net Cost Receipt (Right) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400">
                ESTIMATED ANNUAL NET COST
              </span>
              <div className="text-4xl font-extrabold text-white font-serif mt-1 flex items-baseline gap-1">
                <span className="text-amber-400">${netAnnualCost.toLocaleString()}</span>
                <span className="text-xs text-slate-400 font-sans font-normal">/ academic year</span>
              </div>
            </div>

            {/* Itemized breakdown */}
            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Tuition & Mandatory Fees:</span>
                <span className="font-semibold text-white">${tuitionBase.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Housing & Meal Plan:</span>
                <span className="font-semibold text-white">${housingBase.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Books, Supplies & Technology:</span>
                <span className="font-semibold text-white">${booksAndFees.toLocaleString()}</span>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-slate-200">
                <span>Gross Total Annual Cost:</span>
                <span>${grossCost.toLocaleString()}</span>
              </div>

              {/* Scholarship Deductions */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3.5 rounded-2xl space-y-1">
                <div className="flex justify-between font-bold text-emerald-400">
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    Est. Merit Aid & Grants:
                  </span>
                  <span>-${meritScholarship.toLocaleString()}</span>
                </div>
                <p className="text-[11px] text-emerald-300/80">
                  {gpa >= 3.85
                    ? "Includes Dean's Presidential Fellowship Award"
                    : gpa >= 3.5
                    ? 'Includes Titan Academic Excellence Award'
                    : 'Includes Horizon Opportunity Grant'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  alert(`Financial Aid Breakdown saved! Your estimated net price is $${netAnnualCost.toLocaleString()}/yr.`);
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-2xl text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Official Cost Estimate (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
