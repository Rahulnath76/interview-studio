"use client";

import { useEffect, useState } from "react";
import { BackgroundGlow } from "@/components/BackgroundGlow";
import { Sparkles, ArrowLeft, Upload, FileText, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Spinner } from "@/components/auth/Spinner";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<{
    name: string;
    email: string;
    resumeFileName: string | null;
    hasResume: boolean;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/user/profile");
      const payload = await res.json();
      if (res.ok && payload.success) {
        setProfile(payload.data);
      } else {
        setError(payload.message || "Failed to load user profile.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while loading profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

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
    setError("");
    setSuccessMsg("");

    const files = e.dataTransfer?.files;
    if (files && files.length > 0 && files[0].type === "application/pdf") {
      setFile(files[0]);
    } else {
      setError("Please drop a valid PDF resume file.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setSuccessMsg("");
    const files = e.target.files;
    if (files && files.length > 0 && files[0].type === "application/pdf") {
      setFile(files[0]);
    } else if (files && files.length > 0) {
      setError("Please select a valid PDF file.");
    }
  };

  const handleSave = async () => {
    if (!file) return;
    setUploading(true);
    setError("");
    setSuccessMsg("");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("/api/user/profile", {
        method: "POST",
        body: formData,
      });

      const payload = await res.json();
      if (res.ok && payload.success) {
        setSuccessMsg("Default resume updated successfully!");
        setFile(null);
        if (profile) {
          setProfile({
            ...profile,
            resumeFileName: payload.data.resumeFileName,
            hasResume: true,
          });
        }
      } else {
        setError(payload.message || "Failed to update default resume.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred during upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#09090b] text-zinc-100 font-sans overflow-x-hidden selection:bg-emerald-500/20 selection:text-emerald-300">
      <BackgroundGlow />

      {/* Header */}
      <header className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-zinc-100">
              Interview Studio
            </span>
          </div>

          <Link
            href="/dashboard"
            className="text-xs font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="h-3 w-3" /> Back to Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Profile Settings
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage your personal profile details and default credentials.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Spinner />
            <p className="text-xs text-zinc-500">Loading profile data...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* User Account Info */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/80 p-6 sm:p-8 shadow-xl backdrop-blur-xl space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-zinc-900 pb-3">
                Account Credentials
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div className="space-y-1 bg-zinc-900/20 border border-zinc-900 p-4 rounded-xl">
                  <span className="text-[10px] text-zinc-500 font-mono block">NAME</span>
                  <p className="text-zinc-200 font-medium">{profile?.name}</p>
                </div>
                <div className="space-y-1 bg-zinc-900/20 border border-zinc-900 p-4 rounded-xl">
                  <span className="text-[10px] text-zinc-500 font-mono block">EMAIL</span>
                  <p className="text-zinc-200 font-medium">{profile?.email}</p>
                </div>
              </div>
            </div>

            {/* Default Resume Management */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/80 p-6 sm:p-8 shadow-xl backdrop-blur-xl space-y-6">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-zinc-900 pb-3">
                  Default Resume
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Saving a default resume parses it once and persists it securely in our database. When generating new mock reports, the system will automatically use this resume unless you explicitly upload an override.
                </p>
              </div>

              {/* Status Indicator */}
              <div className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-900/60 flex items-center justify-between text-xs">
                {profile?.hasResume ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />
                    <div>
                      <p className="text-zinc-200 font-medium">Default Resume is Active</p>
                      <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{profile.resumeFileName}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-zinc-450 italic">
                    <p>No default resume uploaded yet.</p>
                  </div>
                )}
              </div>

              {/* Upload Drop Zone */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block font-mono">
                  Upload New Default Resume (PDF)
                </label>

                {!file ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`relative flex flex-col items-center justify-center min-h-[140px] rounded-xl border-2 border-dashed transition-all cursor-pointer ${
                      isDragging
                        ? "border-emerald-500/40 bg-emerald-500/[0.01]"
                        : "border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/20"
                    }`}
                  >
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <Upload className="h-8 w-8 text-zinc-500 mb-2" />
                    <span className="text-xs font-medium text-zinc-300">
                      Drag & drop your PDF file or click to browse
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-1">
                      Max file size: 5MB
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-4 rounded-xl border border-zinc-800 bg-zinc-900/30">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-200 truncate max-w-[200px]">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-0.5">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setFile(null)}
                      className="text-xs font-medium text-zinc-400 hover:text-rose-400 hover:bg-rose-500/5 transition px-2.5 py-1 rounded-lg"
                    >
                      Clear Selection
                    </button>
                  </div>
                )}
              </div>

              {/* Status Messages */}
              {error && (
                <p className="text-xs text-rose-450 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
                  {error}
                </p>
              )}

              {successMsg && (
                <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  {successMsg}
                </p>
              )}

              {/* Save Button */}
              {file && (
                <button
                  onClick={handleSave}
                  disabled={uploading}
                  className="w-full flex h-11.5 items-center justify-center gap-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 px-5 text-sm font-semibold text-zinc-950 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-md shadow-emerald-400/5"
                >
                  {uploading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Spinner />
                      Uploading & Parsing...
                    </span>
                  ) : (
                    "Save Default Resume"
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
