"use client";

import { BackgroundGlow } from "@/components/BackgroundGlow";
import { Hero } from "@/components/interview/Hero";
import { InterviewForm } from "@/components/interview/InterviewForm";
import { InterviewHeader } from "@/components/interview/InterviewHeader";
import LoadingPanel from "@/components/interview/LoadingPanel";
import { useInterviewForm } from "@/hooks/useInterviewForm";

export default function InterviewPage() {
  const {
    handleSubmit,
    resume,
    setResume,
    jobDescription,
    setJobDescription,
    selfDescription,
    setSelfDescription,
    isLoading,
    loadingStep,
    error,
    canSubmit,
    setError,
    hasSavedResume,
    savedResumeFileName,
    useSavedResume,
    setUseSavedResume,
  } = useInterviewForm();

  return (
    <main className="relative min-h-screen bg-[#09090b] text-zinc-100 overflow-x-hidden selection:bg-emerald-500/20 selection:text-emerald-300">
      <BackgroundGlow />
      <InterviewHeader />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(480px,1.2fr)] items-start">
          <Hero />
          <div className="relative">
            {isLoading ? (
              <LoadingPanel loadingStep={loadingStep} />
            ) : (
              <InterviewForm
                handleSubmit={handleSubmit}
                resume={resume}
                setResume={setResume}
                jobDescription={jobDescription}
                setJobDescription={setJobDescription}
                selfDescription={selfDescription}
                setSelfDescription={setSelfDescription}
                error={error}
                canSubmit={canSubmit}
                isLoading={isLoading}
                setError={setError}
                hasSavedResume={hasSavedResume}
                savedResumeFileName={savedResumeFileName}
                useSavedResume={useSavedResume}
                setUseSavedResume={setUseSavedResume}
                onClear={() => {
                  setResume(null);
                  setJobDescription("");
                  setSelfDescription("");
                  setError("");
                }}
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
