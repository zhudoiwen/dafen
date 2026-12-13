interface ImageItem {
  src: string;
  name: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const images: ImageItem[] = [
  { src: `${basePath}/IMG_3015.jpg`, name: "图片 1" },
];

export default function ImageGallery() {
  return (
    <div className="flex justify-center">
      {images.map((img) => (
        <div
          key={img.src}
          className="relative w-full max-w-md rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow bg-zinc-100 dark:bg-zinc-800"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={img.name}
            className="block w-full h-auto"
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
