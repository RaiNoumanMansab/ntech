import Image from "next/image";

export default function BlogCover({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`relative w-full min-w-0 overflow-hidden rounded-xl bg-[#f3ebe1] ${className || "aspect-4/3"}`}>
      <Image src={src} alt="" fill unoptimized className="object-cover object-top" />
    </div>
  );
}
