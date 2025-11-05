"use client";

import Link from "next/link";
import Image from "next/image";
import { config } from "@/lib/constants/config";

export default function NavbarLogo() {
  return (
    <Link href="/dashboard" className="flex items-center space-x-2">
      <Image
        src="/logo.webp"
        alt={`Logo ${config.appName}`}
        width={40}
        height={40}
        className="rounded-md"
        loading="eager"
      />
      <span className="text-xl font-bold text-primary-yellow">{config.appName}</span>
    </Link>
  );
}