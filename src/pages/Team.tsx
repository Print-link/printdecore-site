import { type CountryConfig } from "../config/countries";

interface TeamProps {
  country: CountryConfig;
}

const teamMembers = [
  {
    name: "Kwame Asante",
    role: "Founder & CEO",
    bio: "Passionate about empowering African businesses through technology. Kwame brings over a decade of experience in digital marketplaces and e-commerce.",
    initials: "KA",
  },
  {
    name: "Ama Mensah",
    role: "Chief Technology Officer",
    bio: "Full-stack engineer with a passion for building scalable platforms. Ama leads the technical vision behind Printdecore's marketplace infrastructure.",
    initials: "AM",
  },
  {
    name: "Yaw Boateng",
    role: "Head of Operations",
    bio: "Logistics and supply chain expert ensuring seamless connections between customers and vendors across the continent.",
    initials: "YB",
  },
  {
    name: "Efua Owusu",
    role: "Head of Vendor Relations",
    bio: "Dedicated to building strong partnerships with print vendors. Efua ensures every vendor on our platform delivers exceptional quality.",
    initials: "EO",
  },
  {
    name: "Kofi Adjei",
    role: "Lead Product Designer",
    bio: "Creating intuitive experiences that make professional printing accessible to everyone. Kofi shapes the look and feel of Printdecore.",
    initials: "KAD",
  },
  {
    name: "Abena Darko",
    role: "Marketing & Growth Lead",
    bio: "Driving Printdecore's mission across Africa. Abena leads strategies that connect communities with trusted printing services.",
    initials: "AD",
  },
];

const values = [
  {
    icon: "handshake",
    title: "Trust & Transparency",
    description:
      "We believe in honest, open relationships with our vendors, customers, and each other.",
  },
  {
    icon: "rocket_launch",
    title: "Innovation",
    description:
      "We continuously push boundaries to make printing services more accessible and efficient.",
  },
  {
    icon: "groups",
    title: "Community First",
    description:
      "We're building more than a platform — we're empowering local businesses and communities across Africa.",
  },
  {
    icon: "eco",
    title: "Sustainability",
    description:
      "We promote eco-friendly printing practices and partner with vendors who share our commitment to the environment.",
  },
];

export function Team({ country: _country }: TeamProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-4">
              Our Team
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#181611] dark:text-white mb-6">
              Meet the People Behind{" "}
              <span className="text-primary">Printdecore</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We're a passionate team on a mission to transform the printing
              industry across Africa — connecting customers with trusted,
              quality print vendors in their communities.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#1a1710]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-4">
              Leadership Team
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Experienced professionals dedicated to building Africa's leading
              print marketplace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-gray-50 dark:bg-[#181611] rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800"
              >
                {/* Avatar placeholder */}
                <div className="w-24 h-24 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl font-bold text-primary">
                    {member.initials}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#181611] dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-primary mb-4">
                  {member.role}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-4">
              What Drives Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-2xl text-primary">
                    {value.icon}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#181611] dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-16 lg:py-24 bg-[#181611] dark:bg-[#0a0906]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            We're always looking for talented, passionate people to help us
            build Africa's leading print marketplace. If you're excited about
            making a difference, we'd love to hear from you.
          </p>
          <a
            href="mailto:printdecoreofficial@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-bold text-[#181611] transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
          >
            <span className="material-symbols-outlined text-xl">mail</span>
            Get in Touch
          </a>
        </div>
      </section>
    </>
  );
}
