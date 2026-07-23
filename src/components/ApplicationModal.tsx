import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Upload,
  Sparkles,
  FileText,
  User,
  Mail,
  School
} from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/universityData';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProgramTitle?: string;
}

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  preselectedProgramTitle,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedProgram, setSelectedProgram] = useState<string>(
    preselectedProgramTitle || ACADEMIC_PROGRAMS[0].title
  );
  const [applicantName, setApplicantName] = useState('Alex Mercer');
  const [applicantEmail, setApplicantEmail] = useState('alex.mercer@gmail.com');
  const [highSchool, setHighSchool] = useState('Apex Academy of Science');
  const [gpa, setGpa] = useState('3.88');
  const [essay, setEssay] = useState(
    'I am passionate about pushing the boundaries of artificial intelligence and quantum computing at Apex Horizon University...'
  );
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    const trackingCode = `AHU-${Math.floor(100000 + Math.random() * 900000)}`;
    setApplicationId(trackingCode);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-950 rounded-xl border border-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white font-serif">
              Fall 2026 Undergraduate & Graduate Application
            </h3>
            <p className="text-xs text-slate-400">Apex Horizon University Admissions Office</p>
          </div>
        </div>

        {/* Step Progress Tracker */}
        {step < 4 && (
          <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4 text-xs">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${
                    step === s
                      ? 'bg-indigo-600 text-white'
                      : step > s
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-950 text-slate-500 border border-slate-800'
                  }`}
                >
                  {step > s ? '✓' : s}
                </div>
                <span className={step === s ? 'text-white font-bold' : 'text-slate-500'}>
                  {s === 1 ? 'Personal Info' : s === 2 ? 'Academics' : 'Essay & Docs'}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Personal Info & Program Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Degree Program
              </label>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                {ACADEMIC_PROGRAMS.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title} ({p.level})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Legal Name</label>
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-1 shadow-lg shadow-indigo-600/20"
            >
              Continue to Academic Background
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: High School & Test Scores */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Secondary High School / College Attended
              </label>
              <input
                type="text"
                value={highSchool}
                onChange={(e) => setHighSchool(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Unweighted Cumulative GPA</label>
              <input
                type="text"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 bg-slate-950 text-slate-300 border border-slate-800 py-3 rounded-xl text-sm font-semibold"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-2/3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-1 shadow-lg shadow-indigo-600/20"
              >
                Continue to Essay & Transcript
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Personal Statement & Transcript Upload */}
        {step === 3 && (
          <form onSubmit={handleSubmitApplication} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Personal Statement Statement of Purpose (Max 250 words)
              </label>
              <textarea
                rows={3}
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Document Upload Area */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                High School / Academic Transcript (PDF / Image)
              </label>
              <div
                onClick={() => setUploadedFile('Official_Academic_Transcript_AlexMercer.pdf')}
                className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 bg-slate-950 p-4 rounded-2xl text-center cursor-pointer transition-colors"
              >
                <Upload className="w-6 h-6 text-indigo-400 mx-auto mb-1" />
                <span className="text-xs text-slate-300 font-medium block">
                  {uploadedFile ? uploadedFile : 'Click to Upload Official Transcript'}
                </span>
                <span className="text-[10px] text-slate-500">Supported formats: PDF, DOCX, PNG (Max 15MB)</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 bg-slate-950 text-slate-300 border border-slate-800 py-3 rounded-xl text-sm font-semibold"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-1 shadow-lg shadow-emerald-600/20"
              >
                Submit Application Now
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Submission Confirmation Receipt */}
        {step === 4 && (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white font-serif">
              Application Submitted Successfully!
            </h3>

            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-white">{applicantName}</strong>. Your official application for <strong className="text-indigo-400">{selectedProgram}</strong> has been received by the Admissions Committee.
            </p>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-1 max-w-sm mx-auto">
              <span className="text-slate-500 block uppercase font-bold text-[10px]">Application Tracking ID</span>
              <span className="text-lg font-mono font-bold text-amber-400">{applicationId}</span>
              <span className="text-[10px] text-slate-500 block pt-1">
                A confirmation email has been sent to {applicantEmail}.
              </span>
            </div>

            <button
              onClick={onClose}
              className="bg-indigo-600 text-white font-bold px-8 py-3 rounded-xl text-sm shadow-lg shadow-indigo-600/20 mt-4"
            >
              Done & Return to Homepage
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
