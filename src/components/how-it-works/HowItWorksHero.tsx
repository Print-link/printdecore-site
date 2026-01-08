export function HowItWorksHero() {
  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-3 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-700 dark:text-yellow-400">
            Simple Process
          </span>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl mb-6">
            From file to doorstep in{' '}
            <span className="text-primary underline decoration-wavy decoration-2 underline-offset-4">
              3 simple steps
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            We've streamlined the printing process. Upload your design, get matched with top-rated local vendors, and
            track your delivery in real-time.
          </p>
        </div>
      </div>
    </section>
  )
}

