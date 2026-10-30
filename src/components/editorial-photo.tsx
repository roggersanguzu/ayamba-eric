import Image from "next/image";

export default function EditorialPhoto({ src, alt, caption, className = "" }: {
  src: string; alt: string; caption: string; className?: string;
}) {
  return <figure className={`editorial-photo ${className}`}>
    <div className="editorial-photo-frame"><Image src={src} alt={alt} fill sizes="(max-width: 760px) 90vw, 40vw" /></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
