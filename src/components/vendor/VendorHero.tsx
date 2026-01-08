export function VendorHero() {
  return (
    <section className="w-full px-6 md:px-10 lg:px-40 py-12 md:py-20 flex justify-center bg-white dark:bg-background-dark border-b border-[#e6e3db]/30 dark:border-gray-800">
      <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
        <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-8 flex-1 text-left items-start">
            <div className="flex flex-col gap-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 w-fit">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-bold text-primary-dark dark:text-primary tracking-wide uppercase">
                  Vendor Program
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-[#181611] dark:text-white text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-[-0.033em]">
                Partner with Printdecore:{' '}
                <span className="text-primary-dark dark:text-primary">Expand Your Reach</span>
              </h1>

              {/* Subheading */}
              <h2 className="text-[#6b6659] dark:text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-lg">
                Connect with thousands of customers looking for quality prints. We handle the marketing, payments, and logistics; you focus on the craft.
              </h2>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button className="flex items-center justify-center gap-2 h-14 px-8 rounded-lg bg-primary hover:bg-primary-dark text-[#181611] text-base font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-0.5">
                <span>Join as a Vendor</span>
                <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
              </button>
              <button className="flex items-center justify-center gap-2 h-14 px-8 rounded-lg border border-[#e6e3db] dark:border-gray-700 hover:border-primary dark:hover:border-primary bg-transparent text-[#181611] dark:text-white text-base font-bold transition-all">
                <span>How it works</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 mt-2">
              <div className="flex -space-x-3">
                <img
                  alt="Portrait of a female vendor"
                  className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark bg-gray-200 object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCewkBEQRmdaft9QjgI1-5GP1rm8H_P5SEbThpz_2ynmEbFQTmKma05qfw8ZZybsPK2hwCcq7txYTSw5dp6RUmKeLC_dTn91FkkDLRZCOThUnNavjxSXo2Hdkt6cBM6m8gMIpw0OdZgRWHyYa-NsI3iPzOeF7ulOBq1oOQR-S9kmolnoi1LwdcwdQ4aLqlwgSKTjWDA2hckLzs5zibphsSzUyfDt3q38OD7uvmwmzlIxTAMD7X-O2eDK3eHVYS-na-uI3xLZjsEGA"
                />
                <img
                  alt="Portrait of a male vendor"
                  className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark bg-gray-200 object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzE1TpLGxBlmhMbDoMC5l_WKJ-x4uc7wJywCMHJxOIsbAnMi6a5kGKGeqSAefYjg5Irqlajz7MTZ7qETvQl76WYinxxv12zIP16WpXDAQenXE4SFSqt-CXSm7p5CpbFZ2Es-vcbY-6xxbC7d3NItYwSh1eRJQPEyv_imAflUKCP_S9psU3q7FBYKPr8omJSXYBePlbvMW1JZ-6OV-EWcNjIPwzWf1pcuP0ZvjIYgKNpHzlZLEFwY10tFgCia_sBjdwRARAi65Rmg"
                />
                <img
                  alt="Portrait of a happy vendor"
                  className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark bg-gray-200 object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkTSOatjqG7ASG2TTpCyqp94rDdAh9SNfqM5jT4xGLv5At8JM_rziKexs9P5QxEWnstFG19K0MmhRR3KPIVkt3CT-S0uKqRTuzksLMLJSUPbssZGnr7-WH_GXZw55A5eU93VKLE5CAkLfZ5-Wo6gdMv8L2u5rawpblIXKx3QWQ9HphAhHQfs2knAH4sXCFXeLcs7Dm3k5ren0jZi7UqtLZHrmrO8pVHmf2c22iAmZ5iNGLf6-gt12U1TpLBPTnyR9M4bTqQHhg9w"
                />
              </div>
              <p className="text-sm text-[#6b6659] dark:text-gray-400 font-medium">
                Trusted by <span className="text-[#181611] dark:text-white font-bold">500+ vendors</span>
              </p>
            </div>
          </div>

          {/* Visual Anchor */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-white dark:bg-gray-800">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCNK0YjC-GtUyaw9EOunMZM7JIGoHWEvHNd-X8fhMxixRkk1qfji7Y0irb0QLxis3e5gt1RU6HayUaY2vL95bQoP0Pzyg_EPMEFehCXEWyHViye5LslReo-seB2nTk7pYLoirez2oYKc6UdmzVTy0zQ4zXty5ghdYIAuQE_apxSRt0ZIhgjlNr0sRRe2XTFCfzLvpufTMRdLFWsiRXNTTQSxKoWYCcodrK15LgzhsmsCQTSMD_vRFlXOUXJBo3yCbrLT_PLC4Xwfg')",
                }}
                aria-label="Man working in a modern digital printing shop checking prints"
              ></div>

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">
                    Revenue Growth
                  </span>
                  <span className="text-xl font-black text-[#181611] dark:text-white">
                    +124% <span className="text-green-500 text-sm font-bold align-middle">↑</span>
                  </span>
                </div>
                <div className="h-10 w-28 flex items-end gap-1">
                  <div className="w-full bg-primary/20 rounded-sm h-[40%]"></div>
                  <div className="w-full bg-primary/40 rounded-sm h-[60%]"></div>
                  <div className="w-full bg-primary/60 rounded-sm h-[50%]"></div>
                  <div className="w-full bg-primary/80 rounded-sm h-[80%]"></div>
                  <div className="w-full bg-primary rounded-sm h-[100%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

