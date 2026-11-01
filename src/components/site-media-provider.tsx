"use client";
import { createContext, useContext } from "react";
import type { MediaOverrides } from "@/lib/types";
import { resolveMedia, resolvePhotos } from "@/lib/site-media";
const MediaContext = createContext<MediaOverrides>({});
export default function SiteMediaProvider({
  media,
  children,
}: {
  media: MediaOverrides;
  children: React.ReactNode;
}) {
  return (
    <MediaContext.Provider value={media}>{children}</MediaContext.Provider>
  );
}
export function useMediaAsset(key: string) {
  return resolveMedia(useContext(MediaContext), key);
}
export function useContextPhotos(context: string) {
  return resolvePhotos(useContext(MediaContext), context);
}
