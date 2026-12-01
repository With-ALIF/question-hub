import Image from "next/image";

const LOGO_WIDTH = 2475;
const LOGO_HEIGHT = 999;

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  className = "h-8 w-auto",
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="প্র্যাকটিস"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      sizes="160px"
      priority={priority}
      className={className}
    />
  );
}
