import logoArt from '../assets/LogoArt.png'

export function VendorFooter() {
  return (
    <footer className="w-full px-6 md:px-10 lg:px-40 py-12 bg-background-light dark:bg-background-dark border-t border-[#e6e3db] dark:border-gray-800">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 md:relative md:top-0 md:translate-y-0">
          <img 
            src={logoArt} 
            alt="Printdecore Logo" 
            className="h-20 sm:h-24 lg:h-28 w-auto"
          />
        </div>
        <div className="md:ml-auto flex gap-8 pt-20 md:pt-0">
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
        <p className="text-sm text-[#6b6659] dark:text-gray-500 md:ml-auto pt-20 md:pt-0">© {new Date().getFullYear()} Printdecore Inc.</p>
      </div>
    </footer>
  )
}

