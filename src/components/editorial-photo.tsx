"use client";
import { photoContextLabels } from "@/lib/photo-library";
import { useContextPhotos } from "./site-media-provider";
import PhotoCarousel from "./photo-carousel";

export default function EditorialPhoto({
  context,
  className = "",
}: {
  context: string;
  className?: string;
}) {
  return (
    <PhotoCarousel
      photos={useContextPhotos(context)}
      label={photoContextLabels[context] || context}
      context={context}
      className={`editorial-photo ${className}`}
    />
  );
}
