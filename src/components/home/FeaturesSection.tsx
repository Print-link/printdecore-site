/**
 * Features Section Component
 * 
 * Displays key features/benefits of Printdecore.
 * SEO-optimized with structured data.
 */

export function FeaturesSection() {
  const features = [
    {
      icon: 'rocket_launch',
      title: 'Fast Turnaround',
      description: 'From design to delivery in record time. Most orders are processed and shipped within 24 hours.',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      icon: 'store',
      title: 'Local Vendors',
      description: 'Support your community. We connect you with vetted, high-quality printing shops in your city.',
      iconBg: 'bg-orange-100 dark:bg-orange-900/30',
      iconColor: 'text-orange-600 dark:text-orange-400',
    },
    {
      icon: 'sell',
      title: 'Transparent Pricing',
      description: 'No hidden fees. See exactly what you pay for before you order, with competitive market rates.',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      icon: 'lock_open',
      title: 'Secure Payments',
      description: 'Your transactions are protected. We use industry-standard encryption to keep your data safe.',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
  ]

  return (
    <section className="py-20 bg-white dark:bg-[#1f1a12] relative overflow-hidden" itemScope itemType="https://schema.org/Service">
      {/* Dotted Background Pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#181611 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - SEO Optimized */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-bold text-primary uppercase tracking-wide mb-2">Why Printdecore</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#181611] dark:text-white mb-6" itemProp="name">
            The Smartest Way to Manage Your Printing Needs
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300" itemProp="description">
            We are transforming the fragmented printing industry into a streamlined digital experience. Here is why
            thousands of businesses trust us.
          </p>
        </div>

        {/* Features Grid - Structured Data Ready */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group p-8 rounded-2xl bg-background-light dark:bg-[#2a2418] hover:bg-white dark:hover:bg-[#322c1e] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-gray-100 dark:hover:border-gray-700"
              itemScope
              itemType="https://schema.org/Service"
            >
              <div
                className={`h-14 w-14 rounded-xl ${feature.iconBg} flex items-center justify-center ${feature.iconColor} mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
              </div>
              <h4 className="text-xl font-bold text-[#181611] dark:text-white mb-3" itemProp="name">
                {feature.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed" itemProp="description">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        {/* Explore Link */}
        <div className="mt-16 text-center">
          <a
            href="#features"
            className="inline-flex items-center justify-center gap-2 text-primary font-bold hover:underline underline-offset-4 transition-all"
            aria-label="Explore all Printdecore features"
          >
            Explore all features
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}

