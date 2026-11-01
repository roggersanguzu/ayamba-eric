"use client";
import Image, { type ImageProps } from "next/image";
import { useMediaAsset } from "./site-media-provider";
export default function SitePhoto({
  mediaKey,
  ...props
}: { mediaKey: string } & Omit<ImageProps, "src" | "alt">) {
  const asset = useMediaAsset(mediaKey);
  return (
    <Image
      {...props}
      src={asset.src}
      alt={asset.alt}
      style={{
        ...props.style,
        ...(asset.position ? { objectPosition: asset.position } : {}),
      }}
    />
  );
}
export function SiteMediaCaption({ mediaKey }: { mediaKey: string }) {
  return <>{useMediaAsset(mediaKey).caption}</>;
}
