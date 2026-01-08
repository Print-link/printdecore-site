export function HowItWorksFooter() {
  return (
    <footer className="border-t border-[#f5f3f0] dark:border-neutral-800 bg-white dark:bg-background-dark py-12">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Footer Logo */}
          <div className="flex items-center gap-2 text-slate-900 dark:text-white opacity-80">
            <span className="material-symbols-outlined text-2xl">print</span>
            <span className="text-lg font-bold">Printdecore</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a
              href="#privacy"
              className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors text-sm"
            >
              Terms of Service
            </a>
            <a
              href="#contact"
              className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors text-sm"
            >
              Contact Support
            </a>
          </div>
          <p className="text-sm text-slate-400 dark:text-slate-600">
            © {new Date().getFullYear()} Printdecore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

