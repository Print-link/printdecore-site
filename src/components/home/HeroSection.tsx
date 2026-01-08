/**
 * Hero Section Component
 * 
 * Main hero section with SEO-optimized content, CTA buttons, and trust indicators.
 */


import largeFormat2 from '../../assets/images/largeFormat/large_2.jpg'
import documentPrinting1 from '../../assets/images/documentPrinting/paper_1.jpg'
import sticker1 from '../../assets/images/stickerPrinting/sticker_1.jpeg'
import sticker4 from '../../assets/images/stickerPrinting/sticker_4.png'

export function HeroSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-24 lg:pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Left Content - SEO Optimized */}
        <div className="flex flex-col gap-6 max-w-2xl">
          {/* Main H1 Heading - Primary SEO Target */}
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#181611] dark:text-white leading-[1.1]">
            Print{" "}
            <span className="text-primary relative inline-block">
              Smarter
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-primary/30 -z-10"
                preserveAspectRatio="none"
                viewBox="0 0 100 10"
              >
                <path
                  d="M0 5 Q 50 10 100 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                ></path>
              </svg>
            </span>
            . <br />
            Faster. Anywhere.
          </h1>

          {/* H2 Subheading - Secondary SEO Content */}
          <h2 className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
            The digital marketplace connecting you to top-rated local printing
            vendors. Skip the queues, upload your designs, and get professional
            prints delivered to your doorstep in 24 hours.
          </h2>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
              <span className="material-symbols-outlined text-[20px]">
                shopping_bag
              </span>
              Order a Print
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-transparent px-8 py-4 text-base font-bold text-[#181611] dark:text-white transition-all hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300">
              <span className="material-symbols-outlined text-[20px]">
                storefront
              </span>
              Become a Vendor
            </button>
          </div>

          {/* Trust Indicators - Social Proof for SEO */}
          <div className="mt-8 flex items-center gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
            <div className="flex -space-x-3">
              <img
                alt="Smiling woman portrait - satisfied Printdecore customer"
                className="h-10 w-10 rounded-full border-2 border-white dark:border-[#231d0f] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYDjd7Jq9-ABGhWf-Oip0qT4W1sN-chWEf7NWRTOfuaphMzzszgHUQME2wPPxRlRiIEC2KGyPxMNFmAowaCGDjb_uIu4yGNkThCwQfrC0R7YJl3bP6QjM-B27wZS5CZvNCoL9W88b3mYYQs_SIIK-f_Z3LDu516qwUN_d5qaTTemrMHFQQJd8bMcy3ihv8PpEEzHsPHIOySu_drI3yW5XEf9bmh2Y3R24-5mt1RGCc61JI4JYt7rZvzMW6EWGX1HxAsD-L6Fd3Zg"
              />
              <img
                alt="Man portrait - happy Printdecore customer"
                className="h-10 w-10 rounded-full border-2 border-white dark:border-[#231d0f] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuHbeCN1XMnPMq_qA1mu9_2dkue5khiyrywyXdRY6EnlT3Pu9ktw1UeMPpBg-YGep65zHBbt_rQxRmqBpHQLA8FPh5jKv3EhAAOkXhjgc9FYo-G_1W4RRN16hRyliJV5d8TgUIax4FbtLK8vOL_b145sQAp-uJpGzpcX_Tse2zZx1kO3Yr04QgsXnun9UBqBHe3HV5EN_QK3Z4r8EU772P9P2PSL5QTobmSd4Df1mSRBOxW4uJUIM9xPAKnqhyf2olx3RAE3sYKg"
              />
              <img
                alt="Woman portrait - satisfied Printdecore user"
                className="h-10 w-10 rounded-full border-2 border-white dark:border-[#231d0f] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCt-o5bjn0fY3MYm3KTTe3CN8eBHdYoTFER06ieEat4e9w-3bnT_pkE48eo1l5syN5UUuS-WxyvwkrxEMX6hA8tznx32pTmHhTG8-gMIH2QSijIGzvsJod_sQvg5J7zXVt71lu0KWVdcPqk2xUtox54hw_UrUIcrhUJaW1y_bvqIRNotCYmbOq6w1NSx1_sAcydKN0tDh9e1EvrMn7kp1KoNd2jIe89uQYk3ETAemMh8cnNNhREswiIDkHjQrHvvXD7WU_oOdms7A"
              />
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white dark:border-[#231d0f] bg-gray-100 text-xs font-bold text-gray-600">
                500+
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex text-primary" aria-label="5 star rating">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-[18px] fill-current"
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Trusted by leading businesses
              </span>
            </div>
          </div>
        </div>

        {/* Right Visual - Enhanced with local images */}
        <div className="relative w-full h-full min-h-[400px] flex items-center justify-center lg:justify-end">
          {/* Abstract Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 via-transparent to-transparent rounded-full blur-3xl -z-10"></div>

          {/* Main Image Composition */}
          <div className="relative w-full max-w-lg">
            {/* Floating Card */}
            <div className="absolute -top-12 -left-8 z-20 w-48 rounded-xl bg-white dark:bg-[#2a2418] p-4 shadow-xl border border-gray-100 dark:border-gray-700 hidden sm:block animate-[bounce_3s_infinite]">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Order Status</p>
                  <p className="text-sm font-bold text-[#181611] dark:text-white">Delivered</p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-full rounded-full"></div>
              </div>
            </div>

            {/* Main Image - Using local asset */}
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#2a2418] relative aspect-[4/5] sm:aspect-square bg-gray-100">
              <img
                src={sticker4}
                alt="Professional large format printing services - banners, posters, and signage"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              {/* Stats Card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 dark:bg-[#181611]/95 backdrop-blur rounded-xl border border-white/20 shadow-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">
                      Local Vendors
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-[#181611] dark:text-white">
                        120+
                      </span>
                      <span className="text-xs text-green-600 font-bold flex items-center">
                        <span className="material-symbols-outlined text-[14px]">
                          trending_up
                        </span>
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-[#181611]">
                    <span className="material-symbols-outlined">map</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Gallery Preview - Floating Cards */}
            <div className="absolute -bottom-6 -right-6 z-10 flex gap-2 p-3 bg-white dark:bg-[#2a2418] rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="h-12 w-12 rounded-lg overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm">
                <img
                  src={documentPrinting1}
                  alt="Document printing services"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-12 w-12 rounded-lg overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm">
                <img
                  src={sticker1}
                  alt="Custom sticker printing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-12 w-12 rounded-lg overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm">
                <img
                  src={largeFormat2}
                  alt="Large format printing"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trusted By Section - SEO Trust Signals */}
      <div className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-800">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
          Trusted by fast-growing companies
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale transition-all hover:grayscale-0 hover:opacity-100">
          {["LuxePrint", "FastPress", "Stacked", "EcoPaper", "Colorify"].map(
            (name, index) => (
              <div
                key={name}
                className="flex items-center gap-2 text-xl font-bold text-gray-800 dark:text-gray-200"
              >
                <span className="material-symbols-outlined text-2xl">
                  {["diamond", "bolt", "layers", "forest", "palette"][index]}
                </span>
                {name}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

