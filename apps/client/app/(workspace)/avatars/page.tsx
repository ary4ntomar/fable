"use client";

import { CloudUpload, Scan, Download, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AvatarResponse } from "@/validation/avatar";
import { createAvatar } from "@/services/avatar.service";
import AppSidebar from "@/components/sidebar";

export default function Avatar() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [prevFile, setPrevFile] = useState<string | null>(null);
  const [avatarName, setAvatarName] = useState("");
  const [prevImg, setPrevImg] = useState<string | null>(null);

  // Preview uploaded reference image
  useEffect(() => {
    if (!file) {
      setPrevFile(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPrevFile(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Avatar generation API
  const avatarMutation = useMutation<AvatarResponse, Error, FormData>({
    mutationFn: createAvatar,
  });

  // Generate three headshots
  const handleGenerate = () => {
    if (!file || !avatarName.trim()) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("name", avatarName.trim());

    avatarMutation.mutate(formData);
  };

  // Validate uploaded image
  const handleFile = (selectedFile: File | undefined) => {
    if (!selectedFile) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

    if (!allowedTypes.includes(selectedFile.type)) {
      alert("Please select a JPG, PNG or WEBP image.");
      return;
    }

    setFile(selectedFile);
    avatarMutation.reset();
  };

  // Generated images
  const img = avatarMutation.data?.images;

  const imgRes = img?.map((url, index) => (
    <div
      key={index}
      className="relative h-full w-full overflow-hidden rounded-xl group"
    >
      <img
        src={url}
        alt={`Generated avatar ${index + 1}`}
        className="h-full w-full object-cover"
      />

      {/* Image actions */}
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button
          type="button"
          onClick={() => setPrevImg(url)}
          title="Preview image"
          aria-label={`Preview headshot ${index + 1}`}
          className="rounded-lg border border-white/15 bg-black/70 p-2 text-white backdrop-blur-sm transition hover:bg-accent hover:text-background"
        >
          <Scan size={17} />
        </button>

        <a
          href={url}
          download={`generated-avatar-${index + 1}.png`}
          title="Download image"
          aria-label={`Download headshot ${index + 1}`}
          className="rounded-lg border border-white/15 bg-black/70 p-2 text-white backdrop-blur-sm transition hover:bg-accent hover:text-background"
        >
          <Download size={17} />
        </a>
      </div>

      <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-black/60 px-2 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur-sm">
        HEADSHOT 0{index + 1}
      </span>
    </div>
  ));

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Page Header */}
      <header className=" px-4 pt-4 sm:px-6">
        <div className="flex gap-2 items-center">
          <span className="text-accent hover:white">
            <AppSidebar></AppSidebar>
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-accent border-r pr-2 border-border">
            Avatar Studio
          </h1>
          <p className="mt-1 text-sm text-foreground opacity-80">
            Create professional portraits from a single reference photo.
          </p>
        </div>
      </header>

      <main className="grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
        {/* LEFT PANEL */}
        <section className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4  sm:p-5">
          <div>
            <h2 className="text-base font-semibold text-accent">
              Create your avatar
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-foreground opacity-80">
              Upload a clear reference photo and we'll create three professional
              headshots.
            </p>
          </div>

          {/* Reference Image Upload */}
          <div className="flex flex-col gap-2 h-41">
            <span className="text-xs font-medium text-foreground">
              Reference photo
            </span>

            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  fileInputRef.current?.click();
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                handleFile(e.dataTransfer.files[0]);
              }}
              onDragOver={(e) => e.preventDefault()}
              className="flex h-52 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-accent/50 bg-background/50 transition hover:border-accent hover:bg-background"
            >
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  handleFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />

              {prevFile ? (
                <img
                  src={prevFile}
                  alt="Reference photo preview"
                  className="h-full w-full object-contain"
                />
              ) : (
                <>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-accent">
                    <CloudUpload size={21} />
                  </div>

                  <span className="text-sm font-semibold">
                    Upload reference photo
                  </span>

                  <span className="mt-1 text-xs text-muted-foreground">
                    Drag and drop or browse files
                  </span>

                  <span className="mt-2 text-[10px] tracking-wide text-muted-foreground">
                    JPG · PNG · WEBP
                  </span>
                </>
              )}
            </div>

            {file && (
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs text-muted-foreground">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    avatarMutation.reset();
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="shrink-0 text-xs text-accent hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Project Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="avatar-name" className="text-xs font-medium">
              Project name
            </label>

            <input
              id="avatar-name"
              type="text"
              value={avatarName}
              onChange={(e) => setAvatarName(e.target.value)}
              placeholder="e.g. Professional Portrait"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-accent"
            />
          </div>

          {/* Generation Settings */}
          <div className="border-t border-border pt-4">
            <h3 className="mb-4 text-sm font-semibold">Generation settings</h3>

            <div className="flex flex-col gap-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Number of images</span>
                <span className="font-medium opacity-80">03 (Fixed)</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Image type</span>
                <span className="font-medium opacity-80">Headshots</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Visual style</span>
                <span className="font-medium opacity-80">Professional</span>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!file || !avatarName.trim() || avatarMutation.isPending}
            className="w-full rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-background transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {avatarMutation.isPending
              ? "Generating headshots..."
              : "Generate 3 Headshots"}
          </button>

          {avatarMutation.isError && (
            <p className="text-xs text-red-400">
              {avatarMutation.error.message ||
                "Generation failed. Please try again."}
            </p>
          )}
        </section>

        {/* RIGHT PANEL */}
        <section className="flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-surface p-4 sm:p-5">
          {/* Results Header */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-accent">
                Generated portraits
              </h2>
              <p className="mt-1 text-xs text-muted-foreground opacity-80">
                Your professional headshot collection
              </p>
            </div>

            <span className="shrink-0 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
              {img?.length ?? 0} / 3
            </span>
          </div>

          {/* Image Results */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background"
              >
                <div className="relative aspect-[3/4] w-full  overflow-hidden bg-background/70">
                  {avatarMutation.isPending ? (
                    <div className="flex h-full flex-col items-center justify-center gap-3">
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
                      <span className="text-xs text-muted-foreground">
                        Creating portrait...
                      </span>
                    </div>
                  ) : img?.[index] ? (
                    imgRes?.[index]
                  ) : (
                    <img
                      src={`/img${index + 1}.png`}
                      alt={`Sample portrait ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  )}

                  {!avatarMutation.isPending && !img?.[index] && (
                    <span className="absolute left-2 top-2 rounded-md border border-white/10 bg-black/60 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
                      Sample
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-border px-3 py-3">
                  <div>
                    <p className="text-xs font-semibold opacity-80">
                      Portrait 0{index + 1}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {img?.[index] ? "Generation complete" : "Preview image"}
                    </p>
                  </div>

                  {!avatarMutation.isPending && img?.[index] && (
                    <span className="text-[10px] font-medium text-accent">
                      Ready
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground opacity-80">
            {avatarMutation.isSuccess
              ? "Your portraits have been generated. Preview or download each image individually."
              : "Your generated portraits will appear here. Sample images are shown until generation is complete."}
          </p>
        </section>
      </main>

      {/* Full Image Preview */}
      {prevImg && (
        <div
          onClick={() => setPrevImg(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl"
          >
            <button
              type="button"
              onClick={() => setPrevImg(null)}
              aria-label="Close preview"
              className="absolute -right-3 -top-3 z-10 rounded-full border border-border bg-surface p-2 text-foreground transition hover:bg-accent hover:text-background"
            >
              <X size={19} />
            </button>

            <img
              src={prevImg}
              alt="Full-size generated portrait"
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
