"use client";

import { useState, useEffect } from "react";
import QRCode from "qrcode";

interface ImageItem {
  src: string;
  name: string;
}

// public 目录下的图片列表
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
      <div className="w-full aspect-square bg-zinc-100 dark:bg-zinc-800 rounded-lg animate-pulse" />
    );

  return (
    <div className="bg-white rounded-lg p-2 inline-block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qrDataUrl} alt={`QR for ${url}`} className="w-full h-full" />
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {images.map((img) => {
        const fullUrl = `${baseUrl}${img.src}`;
        return (
          <div
            key={img.src}
            className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow"
          >
            {/* 图片 */}
            <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 底部：信息 + 二维码 */}
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  {img.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {fullUrl}
                </p>
              </div>
              <div className="w-16 h-16 flex-shrink-0">
                {baseUrl && <QRCodeCard url={fullUrl} />}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

