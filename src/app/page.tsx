import ImageGallery from "@/components/ImageGallery";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            图片二维码画廊
          </h1>
        </header>

        <ImageGallery />
      </div>
    </div>
  );
}
