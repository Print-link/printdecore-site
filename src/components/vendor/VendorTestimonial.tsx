export function VendorTestimonial() {
  return (
    <section className="w-full px-6 md:px-10 lg:px-40 py-16 bg-gray-50 dark:bg-gray-900 border-y border-[#e6e3db] dark:border-gray-800">
      <div className="layout-content-container flex flex-col items-center max-w-[960px] mx-auto text-center">
        <span className="material-symbols-outlined text-primary text-5xl mb-6">format_quote</span>
        <blockquote className="text-2xl md:text-3xl font-bold text-[#181611] dark:text-white leading-normal mb-8">
          "Since joining Printdecore, our order volume has doubled. It's the most reliable channel for acquiring new corporate clients in Lagos."
        </blockquote>
        <div className="flex flex-col items-center">
          <img
            alt="Headshot of Tunde A., owner of Lagos Prints"
            className="w-16 h-16 rounded-full bg-cover bg-center mb-3 shadow-md object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALZSg0pyaqtBRXkDg2qD3xjgQIZYdb9JSfF9njAaaUJSIx8BugY48qHTW18ETKt9VTfFVAA2xuP3WIbXp3h3jDixGre1oJkRjNBMLmzxZUKw6giDQXHHQg6vRbtQDVhSrI6bhDDjFbGj9wG_XvKDGa8xxX-XHRiRD-CPNpT3RRhR4e4qg1wjTp4g5u4Fr-y_5PVL2w6W5w6rKYMyY3mCN55GRCXGhb2yD8OWHVdwLQ3v3_P_gny93yQyqZEeie5ZMWpUbJogQoOQ"
          />
          <cite className="text-[#181611] dark:text-white font-bold not-italic">Tunde A.</cite>
          <span className="text-sm text-[#6b6659] dark:text-gray-400">Owner, Lagos Prints</span>
        </div>
      </div>
    </section>
  )
}

