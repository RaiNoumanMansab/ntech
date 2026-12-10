import Image from "next/image";

export default function BlogCover({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`relative aspect-video w-full min-w-0 overflow-hidden rounded-xl bg-line ${className}`}>
      <Image src={src} alt="" fill unoptimized className="object-cover" />
    </div>
  );
}
