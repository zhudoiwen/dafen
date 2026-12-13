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
      <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-lg animate-pulse" />
    );

  return (
    <div className="w-16 h-16 bg-white rounded-lg p-1 flex items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={qrDataUrl}
        alt={`QR for ${url}`}
        className="w-full h-full"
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
            className="flex flex-col bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow"
          >
            {/* 图片 */}
            <div
              className="w-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden"
              style={{ aspectRatio: "1 / 1" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.name}
                loading="lazy"
                className="block w-full h-full object-cover"
              />
            </div>

            {/* 底部：信息 + 二维码 */}
            <div className="p-3 sm:p-4 flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  {img.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {fullUrl}
                </p>
              </div>
              <div className="flex-shrink-0">
                {baseUrl && <QRCodeCard url={fullUrl} />}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
