import Image from "next/image";

export function BackgroundPhoto({
  className,
  src,
  mobile,
  alt = "",
  cover = false,
}: {
  className: string;
  src: string;
  mobile: string;
  alt?: string;
  cover?: boolean;
}) {
  return (
    <picture>
      <source media="(max-width: 720px)" srcSet={mobile} />
      <Image
        className={className}
        src={src}
        alt={alt}
        width={cover ? 1000 : 1440}
        height={cover ? 1500 : 2160}
        unoptimized
        loading={cover ? "eager" : "lazy"}
        fetchPriority={cover ? "high" : undefined}
      />
    </picture>
  );
}
