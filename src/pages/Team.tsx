import { type CountryConfig } from "../config/countries";
import { PageHero, SectionIntro } from "../components/brand/PageHero";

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
    title: "Trust and transparency",
    description:
      "We believe in honest, open relationships with our vendors, customers, and each other.",
  },
  {
    title: "Innovation",
    description:
      "We continuously push boundaries to make printing services more accessible and efficient.",
  },
  {
    title: "Community first",
    description:
      "We're building more than a platform. We're empowering local businesses and communities across Africa.",
  },
  {
    title: "Sustainability",
    description:
      "We promote eco-friendly printing practices and partner with vendors who share our commitment to the environment.",
  },
];

export function Team({ country: _country }: TeamProps) {
  return (
    <>
      <PageHero
        title="The people behind Printdecore"
        lede="We're a team in Accra working to make printing simple across Africa, by connecting customers with trusted print shops in their own communities."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="shell">
          <SectionIntro title="Leadership" />
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {teamMembers.map((member, i) => (
              <article key={member.name}>
                <div
                  aria-hidden
                  className={`flex aspect-[5/4] items-end rounded-[22px] p-6 ${
                    i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-ink text-white" : "bg-stock"
                  }`}
                >
                  <span className="type-display text-[clamp(4rem,7vw,6rem)]">
                    {member.initials}
                  </span>
                </div>
                <h3 className="type-title mt-6 text-[1.6rem]">{member.name}</h3>
                <p className="mt-1 font-medium text-ink-soft">{member.role}</p>
                <p className="mt-3 max-w-sm leading-relaxed text-ink-muted">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stock py-20 lg:py-28">
        <div className="shell">
          <SectionIntro title="What we hold ourselves to" />
          <div className="mt-12 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="border-t-2 border-ink py-6">
                <h3 className="type-title text-[1.35rem]">{value.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white lg:py-24">
        <div className="shell flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
              Want to work with us?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              We're always glad to hear from people who want to help build
              Africa's print marketplace. Tell us what you'd bring.
            </p>
          </div>
          <a href="mailto:printdecoreofficial@gmail.com" className="btn btn-yellow self-start lg:self-end">
            Email the team
          </a>
        </div>
      </section>
    </>
  );
}
