interface Step {
  number: number
  icon: string
  title: string
  description: string
}

export function HowItWorksSteps() {
  const steps: Step[] = [
    {
      number: 1,
      icon: 'cloud_upload',
      title: 'Upload Your Design',
      description:
        'Simply upload your PDF or image file. Our algorithm instantly analyzes dimensions and resolution to ensure print-readiness.',
    },
    {
      number: 2,
      icon: 'storefront',
      title: 'Match with Local Vendors',
      description:
        'We instantly connect you with vetted, best-rated printers in your specific area for the lowest price and fastest turnaround.',
    },
    {
      number: 3,
      icon: 'local_shipping',
      title: 'Track & Receive',
      description:
        'Monitor your print job in real-time from production to dispatch. Get notifications via emails and enjoy doorstep delivery.',
    },
  ]

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-7xl">
        {/* Steps Container */}
        <div className="relative grid gap-8 md:grid-cols-3 lg:gap-12">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[3rem] left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-slate-200 dark:border-neutral-700 -z-10"
          ></div>

          {/* Steps */}
          {steps.map((step) => (
            <div key={step.number} className="group relative flex flex-col items-center text-center">
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-white dark:bg-card-dark shadow-soft border border-slate-100 dark:border-neutral-800 transition-transform duration-300 group-hover:-translate-y-2">
                <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-slate-900 shadow-sm border-2 border-white dark:border-background-dark">
                  {step.number}
                </div>
                <span className="material-symbols-outlined text-5xl text-primary">{step.icon}</span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{step.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Area */}
        <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="inline-flex h-12 min-w-[200px] items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-slate-900 shadow-lg shadow-yellow-500/20 transition-all hover:-translate-y-0.5 hover:bg-yellow-400 hover:shadow-yellow-500/40">
            Get Instant Quote
          </button>
          <button className="inline-flex h-12 min-w-[200px] items-center justify-center rounded-lg bg-white dark:bg-card-dark border border-slate-200 dark:border-neutral-700 px-8 text-base font-bold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-neutral-800">
            Explore Vendors
          </button>
        </div>

        {/* Trust Indicator */}
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="material-symbols-outlined text-lg text-green-500">verified_user</span>
          <span>Trusted by 500+ businesses across the region</span>
        </div>
      </div>
    </section>
  )
}

