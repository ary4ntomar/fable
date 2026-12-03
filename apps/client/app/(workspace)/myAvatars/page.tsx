"use client";

import { useState } from "react";
import AppSidebar from "@/components/sidebar";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Avatar {
  avatarId: string;
  name: string;
  images: string[];
}

export default function MyAvatar() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const { data: avatars = [], isLoading } = useQuery({
    queryKey: ["avatars"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3001/api/v1/avatars", {
        withCredentials: true,
      });

      return res.data.avatars ?? [];
    },
  });

  const images = avatars.flatMap((avatar: Avatar) =>
    avatar.images.map((url: string, index: number) => ({
      url,
      name: avatar.name,
      id: `${avatar.avatarId}-${index}`,
    }))
  );

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <p className="animate-pulse text-sm text-muted-foreground">
          Loading your avatars...
        </p>
      </div>
    );
  }

  return (
    <section className="min-h-screen w-full bg-background text-foreground">

      {/* Header */}
      <header className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-5 sm:px-8">
        <span className="text-accent hover:white">
          <AppSidebar />
        </span>

        <div className="flex items-center gap-3">
          <h1 className="border-r border-border pr-2 text-2xl font-bold text-accent sm:text-3xl">
            My Avatars
          </h1>

          <p className="mt-1 text-xs text-muted-foreground text-sm opacity-80">
            Your generated avatars, collected in one place.
          </p>
        </div>
      </header>

      {/* Avatar Section */}
      <main className="p-4 sm:p-6 lg:p-8">

        {images.length === 0 ? (
          <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-muted bg-surface px-5 text-center">
            <h2 className="text-xl font-semibold">
              No avatars yet
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Your generated avatars will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {images.map((image: { url: string; name: string; id: string }) => (
              <AvatarCard
                key={image.id}
                url={image.url}
                name={image.name}
                onPreview={() => setSelectedImage(image.url)}
              />
            ))}

          </div>
        )}

      </main>

      {/* Image Preview */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-white hover:bg-white/20"
          >
            Close ✕
          </button>

          <img
            src={selectedImage}
            alt="Avatar preview"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

    </section>
  );
}

// Avatar Card
function AvatarCard({
  url,
  name,
  onPreview,
}: {
  url: string;
  name: string;
  onPreview: () => void;
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-background transition duration-200 hover:border-accent/60 hover:shadow-lg">

      <button
        onClick={onPreview}
        className="block w-full overflow-hidden bg-surface"
      >
        <img
          src={url}
          alt={name}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </button>

      <div className="flex items-center justify-between border-t border-border px-4 py-3">

        <p className="truncate text-sm font-medium text-accent">
          {name}
        </p>

        <button
          onClick={onPreview}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-80 transition hover:bg-background hover:text-accent"
        >
          Preview
        </button>

      </div>
    </div>
  );
}
