import { photoLibrary, photoContextLabels } from "@/lib/photo-library";
import PhotoCarousel from "./photo-carousel";

export default function EditorialPhoto({ context, className = "" }: { context: string; className?: string }) {
  return <PhotoCarousel photos={photoLibrary[context]} label={photoContextLabels[context] || context}
    context={context} className={`editorial-photo ${className}`} />;
}
