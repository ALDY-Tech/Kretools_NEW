"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";

const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

// Kita ubah tipe datanya menjadi ImageProps bawaan next/image
export function ImageWithFallback(props: ImageProps) {
  const [didError, setDidError] = useState(false);

  const { src, alt, style, className, ...rest } = props;

  return didError ? (
    <div
      className={`flex items-center justify-center bg-gray-100 ${className ?? ""}`}
      style={style}
    >
      <Image
        src={ERROR_IMG_SRC}
        alt="Error loading image"
        // Lebar dan tinggi default untuk ikon error agar tidak error di Next.js
        width={88}
        height={88}
        // Kita tidak men-spread {...rest} di sini agar dimensi gambar asli
        // tidak memaksa ikon error menjadi melar/gepeng.
      />
    </div>
  ) : (
    <Image
      src={src}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      onError={() => setDidError(true)}
    />
  );
}
