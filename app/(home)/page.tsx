import Image from "next/image";

export default function HomePage() {
  return (
    <main className="text-fd-foreground flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 pb-12 md:pb-20">
      <div className="flex max-w-2xl flex-col items-center gap-8 text-center">
        <div className="flex items-center select-none">
          <Image
            src="/logo-transparent.png"
            alt="H"
            width={60}
            height={60}
            className="size-11 shrink-0 rounded-md sm:size-14 md:size-20"
          />
          <h1 className="-ml-1 text-4xl font-bold tracking-tight text-fd-primary sm:text-5xl md:-ml-2 md:text-6xl">
            oYoVista
          </h1>
        </div>
        <p className="text-base leading-relaxed text-fd-muted-foreground sm:text-lg md:text-xl text-balance">
          A Discord bot for HoYoVerse titles supporting Honkai Impact 3rd, Genshin Impact, Honkai:
          Star Rail, and Zenless Zone Zero. Automatic daily sign in and code redeems with access to
          various features from HoYoLAB.
        </p>
        <div className="space-x-4">
          <a
            href="/invite"
            target="_blank"
            className="rounded-md bg-fd-primary px-6 py-3 text-base font-medium text-fd-background transition-opacity hover:opacity-90 sm:text-lg"
          >
            Add App
          </a>
          <a
            href="/discord"
            target="_blank"
            className="rounded-md bg-gray-200 px-6 py-3 text-base font-medium text-gray-800 transition-opacity hover:opacity-90 sm:text-lg"
          >
            Join Discord
          </a>
        </div>
      </div>
    </main>
  );
}
