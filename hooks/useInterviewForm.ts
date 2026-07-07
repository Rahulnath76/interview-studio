import { PROCESSING_STEPS } from "@/constants/interview";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function useInterviewForm() {
  const router = useRouter();
  const [resume, setResume] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState("");

  const [hasSavedResume, setHasSavedResume] = useState(false);
  const [savedResumeFileName, setSavedResumeFileName] = useState<string | null>(null);
  const [useSavedResume, setUseSavedResume] = useState(false);

  useEffect(() => {
    async function checkProfile() {
      try {
        const res = await fetch("/api/user/profile");
        const payload = await res.json();
        if (res.ok && payload.success && payload.data.hasResume) {
          setHasSavedResume(true);
          setSavedResumeFileName(payload.data.resumeFileName);
          setUseSavedResume(true);
        }
      } catch (err) {
        console.error("Failed to check user resume profile:", err);
      }
    }
    checkProfile();
  }, []);

  const canSubmit = Boolean(
    (resume || (hasSavedResume && useSavedResume)) &&
    jobDescription.trim() &&
    selfDescription.trim()
  );

  useEffect(() => {
    if (!isLoading) {
      return;
    }

    const interval = setInterval(() => {
      setLoadingStep((prev) =>
        prev < PROCESSING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 2400);

    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = async () => {
    if (!resume && !(hasSavedResume && useSavedResume)) {
      setError("Resume is required.");
      return;
    }
    setLoadingStep(0);
    setIsLoading(true);
    setError("");

    const formData = new FormData();

    if (resume) {
      formData.append("resume", resume);
    }
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);

    try {
      const response = await fetch("/api/interview", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message ?? "Unable to generate report.");
      }

      const generatedId =
        payload.data?._id || payload.data?.id || payload.reportId;

      if (generatedId) {
        router.push(`/interview/${generatedId}`);
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while generating your report."
      );

      setIsLoading(false);
      setLoadingStep(0);
    }
  };

  return {
    handleSubmit,
    resume,
    setResume,
    jobDescription,
    setJobDescription,
    selfDescription,
    setSelfDescription,
    setError,
    isLoading,
    loadingStep,
    error,
    canSubmit,
    hasSavedResume,
    savedResumeFileName,
    useSavedResume,
    setUseSavedResume,
  };
}
