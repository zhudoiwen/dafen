"use client";

import { useState, useEffect } from "react";
import QRCode from "qrcode";

export default function QRCodeGenerator() {
  const [url, setUrl] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState(false);

  // 获取当前页面的 URL 作为默认值
  useEffect(() => {
    if (typeof window !== "undefined") {
      setUrl(window.location.href);
    }
  }, []);

  // 生成二维码
  useEffect(() => {
    const generateQR = async () => {
      if (!url.trim()) {
        setQrDataUrl("");
        return;
      }
      try {
        setError("");
        const dataUrl = await QRCode.toDataURL(url, {
          width: 400,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#ffffff",
          },
        });
        setQrDataUrl(dataUrl);
      } catch (err) {
        setError("生成二维码失败");
        console.error(err);
      }
    };

    const timer = setTimeout(generateQR, 300);
    return () => clearTimeout(timer);
  }, [url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 忽略复制错误
    }
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `qrcode-${Date.now()}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="mb-6">
        <label
          htmlFor="url-input"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
        >
          输入网址或文本
        </label>
        <input
          id="url-input"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
        />
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      {qrDataUrl && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex flex-col items-center">
            <div className="p-4 bg-white rounded-xl mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt="QR Code"
                className="w-64 h-64"
              />
            </div>

            <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center mb-6 break-all max-w-full">
              {url}
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleCopy}
                className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                {copied ? "已复制 ✓" : "复制链接"}
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                下载二维码
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
