"use client";

import { useState } from "react";
import Link from "next/link";

export function Logo() {
  const [logoError, setLogoError] = useState(false);

  return (
    <Link href="/" className="flex items-center gap-2">
      {!logoError && (
        <img
          src="/logo.png"
          alt="OBG Genius Logo"
          className="h-8 w-8 object-contain"
          loading="lazy"
          onError={() => setLogoError(true)}
        />
      )}
      <h1 className="text-xl font-bold tracking-tight text-gradient cursor-pointer">OBG Genius</h1>
    </Link>
  );
}
