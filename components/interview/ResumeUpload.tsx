import { useState } from "react";
import { Upload, FileText, Trash2, FileSignature } from "lucide-react";

interface ResumeUploadProps {
  resume: File | null;
  setResume: React.Dispatch<React.SetStateAction<File | null>>;
  setError: React.Dispatch<React.SetStateAction<string>>;
  hasSavedResume?: boolean;
  savedResumeFileName?: string | null;
  useSavedResume?: boolean;
  setUseSavedResume?: React.Dispatch<React.SetStateAction<boolean>>;
}

const ResumeUpload = ({
  resume,
  setResume,
  setError,
  hasSavedResume = false,
  savedResumeFileName = null,
  useSavedResume = false,
  setUseSavedResume,
}: ResumeUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const formattedFileSize = resume
    ? resume.size < 1024 * 100
      ? `${(resume.size / 1024).toFixed(1)} KB`
      : `${(resume.size / 1024 ** 2).toFixed(2)} MB`
    : "";

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer?.files;

    if (files && files.length > 0 && files[0].type === "application/pdf") {
      setResume(files[0]);
      setError("");
    } else {
      setError("Please drop a valid PDF resume file.");
    }
  };

  let content;

  if (resume) {
    content = (
      <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-all">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <FileText className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-100 truncate pr-2">
              {resume.name}
            </p>
            <p className="text-2xs font-mono text-emerald-300/80 mt-0.5">
              {formattedFileSize} 
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setResume(null);
          }}
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/25 cursor-pointer"
          title="Remove resume"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    );
  } else if (hasSavedResume && useSavedResume) {
    content = (
      <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/20 p-4 transition-all">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-450">
            <FileText className="h-5 w-5 text-zinc-500" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-200 truncate pr-2">
              Using Saved Default Resume
            </p>
            <p className="text-2xs font-mono text-zinc-500 mt-0.5">
              {savedResumeFileName || "default_resume.pdf"}
            </p>
          </div>
        </div>
        <button
          onClick={() => setUseSavedResume && setUseSavedResume(false)}
          type="button"
          className="px-2.5 py-1 text-2xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg border border-zinc-850 hover:border-zinc-800 transition-all cursor-pointer"
        >
          Upload New File
        </button>
      </div>
    );
  } else {
    content = (
      <div className="space-y-2">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative flex flex-col items-center justify-center min-h-[140px] rounded-xl border-2 border-dashed transition-all cursor-pointer ${
            isDragging
              ? "border-emerald-400 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.05)]"
              : "border-zinc-800 hover:border-zinc-700 bg-zinc-900/30 hover:bg-zinc-900/50"
          }`}
        >
          <input
            accept="application/pdf"
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            id="resume"
            name="resume"
            onChange={(event) => {
              setResume(event.target.files?.[0] ?? null);
              setError("");
            }}
            type="file"
          />
          <div className="text-center p-4 space-y-2">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800">
              <Upload className="h-4.5 w-4.5 text-zinc-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-200">
                Click to upload or drag & drop here
              </p>
              <p className="text-[10px] text-zinc-500 mt-0.5">
                Adobe PDF format only (max 10MB)
              </p>
            </div>
          </div>
        </div>

        {hasSavedResume && setUseSavedResume && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setUseSavedResume(true)}
              className="text-[10px] font-medium text-emerald-400 hover:text-emerald-300 hover:underline cursor-pointer bg-transparent border-none p-0"
            >
              ← Use saved default resume instead ({savedResumeFileName})
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
        <FileSignature className="h-3.5 w-3.5 text-emerald-400" />
        Resume Portfolio (PDF)
      </label>

      {content}
    </div>
  );
};

export { ResumeUpload };
