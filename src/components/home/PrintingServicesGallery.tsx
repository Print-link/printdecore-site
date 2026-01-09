/**
 * Printing Services Gallery Component
 * 
 * Showcases different printing services with images and descriptions.
 * SEO-optimized with structured data.
 */

// Import local images
import largeFormat1 from '../../assets/images/largeFormat/large_1.jpg'
import largeFormat2 from '../../assets/images/largeFormat/large_2.jpg'
import documentPrinting1 from '../../assets/images/documentPrinting/paper_1.jpg'
import documentPrinting2 from '../../assets/images/documentPrinting/paper_2.jpg'
import sticker1 from '../../assets/images/stickerPrinting/sticker_1.jpeg'
import sticker2 from '../../assets/images/stickerPrinting/sticker_2.jpg'

export function PrintingServicesGallery() {
  const services = [
    {
      name: 'Large Format Printing',
      description: 'Banners, posters, and signage for your business',
      image: largeFormat1,
      icon: 'aspect_ratio',
      examples: ['Banners', 'Posters', 'Signage'],
    },
    {
      name: 'Document Printing',
      description: 'Professional business cards, flyers, and brochures',
      image: documentPrinting1,
      icon: 'description',
      examples: ['Business Cards', 'Flyers', 'Brochures'],
    },
    {
      name: 'Sticker Printing',
      description: 'Custom stickers and vinyl labels',
      image: sticker1,
      icon: 'label',
      examples: ['Custom Stickers', 'Vinyl Labels', 'Decals'],
    },
  ]

  return (
    <section className="py-20 lg:py-32 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#181611] dark:text-white mb-4">
            Our Printing Services
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our trusted partner print agents provide a wide range of professional printing services. 
            From large format banners to custom stickers, we connect you with nearby quality printing partners 
            who handle all the printing and delivery.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <article
              key={service.name}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-[#2a2418] border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:-translate-y-2"
              itemScope
              itemType="https://schema.org/Service"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.name} - ${service.description}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  itemProp="image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Icon Badge */}
                <div className="absolute top-4 right-4 h-12 w-12 rounded-xl bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-[#181611]">
                    {service.icon}
                  </span>
                </div>

                {/* Service Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2" itemProp="name">
                    {service.name}
                  </h3>
                  <p className="text-white/90 text-sm" itemProp="description">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Examples List */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {service.examples.map((example) => (
                    <span
                      key={example}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Images Showcase */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="relative group overflow-hidden rounded-xl aspect-square">
            <img
              src={documentPrinting2}
              alt="Professional document printing - business cards and flyers"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-bold text-sm">Business Cards</span>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-xl aspect-square">
            <img
              src={sticker2}
              alt="Custom sticker printing services"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-bold text-sm">Custom Stickers</span>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-xl aspect-square">
            <img
              src={largeFormat2}
              alt="Large format banner printing"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-bold text-sm">Banners</span>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-xl aspect-square bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <div className="text-center p-6">
              <span className="material-symbols-outlined text-5xl text-primary mb-2 block">
                add_circle
              </span>
              <p className="text-sm font-bold text-[#181611] dark:text-white">
                And More...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

