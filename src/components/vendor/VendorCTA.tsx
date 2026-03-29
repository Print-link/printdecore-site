import { WaitlistForm } from "../home/WaitlistForm";

export function VendorCTA() {
  return (
    <section className="w-full px-6 md:px-10 lg:px-40 py-24 bg-white dark:bg-background-dark">
      <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="relative overflow-hidden rounded-3xl bg-[#181611] dark:bg-gray-800 px-6 py-16 md:px-20 md:py-24 text-center shadow-2xl">
          {/* Background Pattern */}
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{
              backgroundImage: 'radial-gradient(#fbbd23 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          ></div>

          <div className="relative z-10 flex flex-col items-center gap-8">
            <h2 className="text-white text-3xl md:text-5xl font-black leading-tight max-w-3xl">
              Ready to grow your printing business?
            </h2>
            <p className="text-gray-300 text-lg md:text-xl font-normal max-w-2xl">
              We're launching soon. Join the vendor waitlist to get early access and start receiving orders from day one.
            </p>
            <WaitlistForm
              userType="vendor"
              variant="cta"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
