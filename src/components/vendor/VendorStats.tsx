interface Stat {
  icon: string
  label: string
  value: string
  description: string
}

export function VendorStats() {
  const stats: Stat[] = [
    {
      icon: 'storefront',
      label: 'Active Vendors',
      value: '500+',
      description: 'Verified local print shops',
    },
    {
      icon: 'payments',
      label: 'Revenue Generated',
      value: '$1M+',
      description: 'Paid out to vendors this year',
    },
    {
      icon: 'trending_up',
      label: 'Yearly Growth',
      value: '300%',
      description: 'Increase in platform orders',
    },
  ]

  return (
    <section className="w-full px-6 md:px-10 lg:px-40 py-12 bg-background-light dark:bg-background-dark">
      <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-2 rounded-xl p-8 bg-white dark:bg-gray-800/50 border border-[#e6e3db] dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-primary-dark dark:text-primary text-3xl">
                  {stat.icon}
                </span>
                <p className="text-[#6b6659] dark:text-gray-400 text-sm font-bold uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
              <p className="text-[#181611] dark:text-white text-4xl font-black tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

