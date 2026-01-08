export function VendorFooter() {
  return (
    <footer className="w-full px-6 md:px-10 lg:px-40 py-12 bg-background-light dark:bg-background-dark border-t border-[#e6e3db] dark:border-gray-800">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-black text-xl">
          <span className="text-[#181611] dark:text-white">Printdecore</span>
          <span className="text-primary text-2xl leading-none">.</span>
        </div>
        <div className="flex gap-8">
          <a
            href="#terms"
            className="text-sm text-[#6b6659] dark:text-gray-400 hover:text-primary transition-colors"
          >
            Terms
          </a>
          <a
            href="#privacy"
            className="text-sm text-[#6b6659] dark:text-gray-400 hover:text-primary transition-colors"
          >
            Privacy
          </a>
          <a
            href="#vendor-guidelines"
            className="text-sm text-[#6b6659] dark:text-gray-400 hover:text-primary transition-colors"
          >
            Vendor Guidelines
          </a>
        </div>
        <p className="text-sm text-[#6b6659] dark:text-gray-500">© {new Date().getFullYear()} Printdecore Inc.</p>
      </div>
    </footer>
  )
}

