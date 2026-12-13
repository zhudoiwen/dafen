interface ImageItem {
  src: string;
  name: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const images: ImageItem[] = [
  { src: `${basePath}/1236_1797142018.JPG`, name: "图片 1" },
  { src: `${basePath}/1249_1797145171.JPG`, name: "图片 2" },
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

          <div className="absolute left-2 top-2 sm:left-3 sm:top-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm">
            <p className="text-xs font-medium text-white leading-tight">
              {img.name}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
