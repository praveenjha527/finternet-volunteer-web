"use client";

import Image from "next/image";

type FinternetLogoProps = {
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
};

export default function FinternetLogo({
  width = 140,
  height = 32,
  className = "",
  priority = true,
  alt = "Finternet logo",
}: FinternetLogoProps) {
  return (
    <Image
      src="/finternetLogo.png"
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
