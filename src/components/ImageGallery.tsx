"use client";

import { useState, useEffect } from "react";
import QRCode from "qrcode";

interface ImageItem {
  src: string;
  name: string;
}

const images: ImageItem[] = [
  { src: "/1236_1797142018.JPG", name: "图片 1" },
  { src: "/1249_1797145171.JPG", name: "图片 2" },
  { src: "/1251_1797145322.JPG", name: "图片 3" },
  { src: "/1252_1797146465.JPG", name: "图片 4" },
  { src: "/1253_1797146490.JPG", name: "图片 5" },
  { src: "/1254_1797146491.JPG", name: "图片 6" },
  { src: "/1255_1797146492.JPG", name: "图片 7" },
  { src: "/1256_1797146493.JPG", name: "图片 8" },
];

function QRCodeCard({ url }: { url: string }) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    QRCode.toDataURL(url, {
      width: 200,
      margin: 1,
      color: { dark: "#000000", light: "#ffffff" },
    }).then(setQrDataUrl);
  }, [url]);

  if (!qrDataUrl)
    return (
      <div className="w-14 h-14 bg-white/60 rounded-lg animate-pulse" />
    );

  return (
    <div className="w-14 h-14 bg-white rounded-lg p-1 shadow-lg backdrop-blur-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={qrDataUrl}
        alt={`QR for ${url}`}
        className="block w-full h-full"
      />
    </div>
  );
}

export default function ImageGallery() {
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
      {images.map((img) => {
        const fullUrl = `${baseUrl}${img.src}`;
        return (
          <div
            key={img.src}
            className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow bg-zinc-100 dark:bg-zinc-800"
            style={{ aspectRatio: "1 / 1" }}
          >
            {/* 图片 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.name}
              loading="lazy"
              className="block w-full h-full object-cover"
            />

            {/* 名称 overlay（左下角） */}
            <div className="absolute left-2 top-2 sm:left-3 sm:top-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm">
              <p className="text-xs font-medium text-white leading-tight">
                {img.name}
              </p>
            </div>

            {/* 微信二维码（右下角） */}
            <div className="absolute right-2 bottom-2 sm:right-3 sm:bottom-3">
              {baseUrl && <QRCodeCard url={fullUrl} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
