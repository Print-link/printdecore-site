import instantCustomerAccessImage from "../../assets/images/whyjoin/instantCustomerAccessImage.jpg";
import securePaymentImage from "../../assets/images/whyjoin/securePaymentImage.jpg";
import businessToolsIllustration from "../../assets/images/whyjoin/bussinessToolsIllustration.jpg";
import potfolioOverview from "../../assets/images/vendorFeatures/potforlioOverview.png";

export function VendorFeatures() {
  return (
    <section className="w-full bg-white dark:bg-background-dark">
      {/* Section Header */}
      <div className="w-full px-6 md:px-10 lg:px-40 py-16">
        <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full">
          <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-widest mb-2">
              Why Join?
            </div>
            <h2 className="text-[#181611] dark:text-white text-3xl md:text-5xl font-black leading-tight tracking-tight">
              Everything you need to scale your print business
            </h2>
            <p className="text-[#6b6659] dark:text-gray-400 text-lg">
              We've built the infrastructure so you can focus on what you do
              best: high-quality printing.
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Preview Section */}
      <div className="w-full px-6 md:px-10 lg:px-40 py-16 border-t border-[#e6e3db] dark:border-gray-800">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Content */}
            <div className="w-full lg:w-5/12">
              <div className="w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary-dark dark:text-primary text-[32px]">
                  dashboard
                </span>
              </div>
              <h3 className="text-[#181611] dark:text-white text-2xl md:text-3xl font-black leading-tight mb-4">
                Your entire business, one dashboard
              </h3>
              <p className="text-[#6b6659] dark:text-gray-400 text-lg leading-relaxed mb-6">
                See your revenue, track every order, and read customer reviews
                — all from one place. No spreadsheets, no guesswork, just
                clear numbers that help you make better decisions.
              </p>
              <ul className="space-y-3">
                {[
                  "Track daily revenue and order volume in real time",
                  "Monitor branch performance side by side",
                  "Read and respond to customer reviews",
                  "See which services bring in the most business",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[#6b6659] dark:text-gray-400 text-sm"
                  >
                    <span
                      className="material-symbols-outlined text-primary text-base mt-0.5 flex-shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Dashboard Image */}
            <div className="w-full lg:w-7/12">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1f1a12]">
                <img
                  src={potfolioOverview}
                  alt="Printdecore vendor dashboard showing branch performance, revenue tracking, and customer reviews"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 1: Instant Customer Access - Image Left, Content Right */}
      <div className="w-full border-t border-[#e6e3db] dark:border-gray-800">
        <div className="w-full flex flex-col lg:flex-row">
          {/* Image Section */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-[500px] bg-gray-100 dark:bg-gray-900">
            <img
              src={instantCustomerAccessImage}
              alt="Instant Customer Access"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2 flex items-center px-6 md:px-10 lg:px-16 py-16 lg:py-24 bg-white dark:bg-background-dark">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-dark dark:text-primary text-[32px]">
                    person_add
                  </span>
                </div>
                <h3 className="text-[#181611] dark:text-white text-3xl md:text-4xl font-black leading-tight">
                  Instant Customer Access
                </h3>
              </div>
              <p className="text-[#6b6659] dark:text-gray-400 text-lg md:text-xl leading-relaxed">
                Stop spending money on ads and chasing leads. We bring the
                high-intent orders directly to your dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 2: Secure Payments - Content Left, Image Right */}
      <div className="w-full border-t border-[#e6e3db] dark:border-gray-800">
        <div className="w-full flex flex-col lg:flex-row-reverse">
          {/* Image Section */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-[500px] bg-gray-100 dark:bg-gray-900">
            <img
              src={securePaymentImage}
              alt="Secure Payments"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2 flex items-center px-6 md:px-10 lg:px-16 py-16 lg:py-24 bg-white dark:bg-background-dark">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-dark dark:text-primary text-[32px]">
                    verified_user
                  </span>
                </div>
                <h3 className="text-[#181611] dark:text-white text-3xl md:text-4xl font-black leading-tight">
                  Secure Payments
                </h3>
              </div>
              <p className="text-[#6b6659] dark:text-gray-400 text-lg md:text-xl leading-relaxed">
                No more chasing invoices. Get paid on time, every time, through
                our automated escrow system upon delivery.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 3: Business Tools - Image Left, Content Right */}
      <div className="w-full border-t border-[#e6e3db] dark:border-gray-800">
        <div className="w-full flex flex-col lg:flex-row">
          {/* Image Section */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-[500px] bg-gray-100 dark:bg-gray-900">
            <img
              src={businessToolsIllustration}
              alt="Business Tools"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2 flex items-center px-6 md:px-10 lg:px-16 py-16 lg:py-24 bg-white dark:bg-background-dark">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-dark dark:text-primary text-[32px]">
                    bar_chart
                  </span>
                </div>
                <h3 className="text-[#181611] dark:text-white text-3xl md:text-4xl font-black leading-tight">
                  Business Tools
                </h3>
              </div>
              <p className="text-[#6b6659] dark:text-gray-400 text-lg md:text-xl leading-relaxed">
                Manage orders, track earnings, and analyze your best-selling
                products with our simple, powerful vendor dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
