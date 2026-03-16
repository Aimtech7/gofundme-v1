export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
          Fund Your Dreams. <span className="text-primary">Change the World.</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground text-balance max-w-2xl mx-auto">
          The most powerful, beautifully designed crowdfunding platform to help your community, launch your startup, or support a personal cause.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="/create"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Start a GoFundMe
          </a>
          <a href="/discover" className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors">
            Discover Campaigns <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </main>
  );
}
