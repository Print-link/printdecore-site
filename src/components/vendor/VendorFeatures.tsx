interface Feature {
  icon: string
  title: string
  description: string
}

export function VendorFeatures() {
  const features: Feature[] = [
    {
      icon: 'person_add',
      title: 'Instant Customer Access',
      description:
        'Stop spending money on ads and chasing leads. We bring the high-intent orders directly to your dashboard.',
    },
    {
      icon: 'verified_user',
      title: 'Secure Payments',
      description:
        'No more chasing invoices. Get paid on time, every time, through our automated escrow system upon delivery.',
    },
    {
      icon: 'bar_chart',
      title: 'Business Tools',
      description:
        'Manage orders, track earnings, and analyze your best-selling products with our simple, powerful vendor dashboard.',
    },
  ]

  return (
    <section className="w-full px-6 md:px-10 lg:px-40 py-20 bg-white dark:bg-background-dark">
      <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="flex flex-col gap-16">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-widest mb-2">
              Why Join?
            </div>
            <h2 className="text-[#181611] dark:text-white text-3xl md:text-5xl font-black leading-tight tracking-tight">
              Everything you need to scale your print business
            </h2>
            <p className="text-[#6b6659] dark:text-gray-400 text-lg">
              We've built the infrastructure so you can focus on what you do best: high-quality printing.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group flex flex-col gap-6 rounded-2xl border border-[#e6e3db] dark:border-gray-800 bg-background-light dark:bg-gray-900/40 p-8 hover:border-primary/50 transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span className="material-symbols-outlined text-primary-dark dark:text-primary text-[32px] group-hover:text-[#181611] transition-colors">
                    {feature.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[#181611] dark:text-white text-xl font-bold leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-[#6b6659] dark:text-gray-400 text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

