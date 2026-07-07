import { CalendarDays, Sparkles } from "lucide-react";
import { ErrorAlert } from "./ErrorAlert";
import CandidateContextSection from "./CandidateContextSection";
import { JobDescriptionSection } from "./JobDescription";
import { ResumeUpload } from "./ResumeUpload";

interface InterviewFormProps {
    handleSubmit: () => void;
    resume: File | null;
    setResume: React.Dispatch<React.SetStateAction<File | null>>;
    jobDescription: string;
    setJobDescription: (desc: string) => void;
    selfDescription: string;
    setSelfDescription: (desc: string) => void;
    isLoading: boolean;
    setError:  React.Dispatch<React.SetStateAction<string>>;
    error: string;
    canSubmit: boolean;
    onClear: () => void;
    hasSavedResume?: boolean;
    savedResumeFileName?: string | null;
    useSavedResume?: boolean;
    setUseSavedResume?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const InterviewForm = ({
    resume,
    jobDescription,
    selfDescription,
    isLoading,
    error,
    canSubmit,
    setResume,
    setJobDescription,
    setSelfDescription,
    handleSubmit,
    setError,
    onClear,
    hasSavedResume = false,
    savedResumeFileName = null,
    useSavedResume = false,
    setUseSavedResume
}: InterviewFormProps) => {
    return (
            <form
                className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 sm:p-8 shadow-xl backdrop-blur-xl space-y-6"
                onSubmit={(e) => {e.preventDefault(); handleSubmit();}}
              >
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Configure Studio
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    All fields are mandatory to calibrate matching logic.
                  </p>
                </div>

                <ResumeUpload
                  resume={resume}
                  setResume={setResume}
                  setError={setError}
                  hasSavedResume={hasSavedResume}
                  savedResumeFileName={savedResumeFileName}
                  useSavedResume={useSavedResume}
                  setUseSavedResume={setUseSavedResume}
                />

                <JobDescriptionSection
                  value={jobDescription}
                  onChange={setJobDescription}
                />

                <CandidateContextSection
                  value={selfDescription}
                  onChange={setSelfDescription}
                />

                {error && <ErrorAlert error={error} />}

                <div className="pt-2 flex gap-3">
                  <button
                    onClick={onClear}
                    type="button"
                    className="px-4 rounded-xl border border-zinc-800 hover:bg-zinc-900 text-xs font-medium text-zinc-400 hover:text-white transition-all cursor-pointer"
                  >
                    Clear All
                  </button>

                  <button
                    className="flex-1 flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-5 text-xs font-semibold text-zinc-950 transition hover:opacity-95 active:scale-98 disabled:cursor-not-allowed disabled:from-zinc-800 disabled:to-zinc-800 disabled:text-zinc-500 disabled:opacity-50 shadow-lg shadow-emerald-500/10 cursor-pointer"
                    disabled={!canSubmit || isLoading}
                    type="submit"
                  >
                    <Sparkles className="h-4 w-4" /> Generate Interview Report
                  </button>
                </div>
              </form>
    );
}