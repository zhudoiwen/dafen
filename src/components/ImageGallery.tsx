interface ImageItem {
  src: string;
  name: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const images: ImageItem[] = [
  { src: `${basePath}/1236_1797142018.JPG`, name: "图片 1" },
];

export default function ImageGallery() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
      {images.map((img) => (
        <div
          key={img.src}
          className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow bg-zinc-100 dark:bg-zinc-800"
          style={{ aspectRatio: "1 / 1" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={img.name}
            loading="lazy"
            className="block w-full h-full object-cover"
          />

          {/* 左下角：名称标签 */}
          <div className="absolute left-2 top-2 sm:left-3 sm:top-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm">
            <p className="text-xs font-medium text-white leading-tight">
              {img.name}
            </p>
          </div>

          {/* 右下角：QQ 二维码 */}
          <div className="absolute right-2 bottom-2 sm:right-3 sm:bottom-3 w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden shadow-lg border-2 border-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/qq-qrcode.jpg`}
              alt="QQ 二维码"
              className="block w-full h-full object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
