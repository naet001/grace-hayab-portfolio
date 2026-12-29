import { Section } from "@/components/Section"

const services = [
  {
    href: "#",
    title: "The Paid Group LinkedIn Consistency and Strategy Challenge",
    description:
      "This is where structure which includes full Linkedin Profile Optimization, full Linkedin Audit, a detailed content prompt calendar, strategic tasks and live sessions on story telling and pitching secrets. You will also enjoy an accountable community that keeps you posting consistently. You are bound to build a personal brand at the end of the challenge.",
  },
  {
    href: "#",
    title: "One-on-One Personal Brand Coaching",
    description:
      "I'll hold your hands on building a personal strategy built around you and your goals. You'll also get a detailed material that guides you on the how and why and what of personal branding. You'll have access to me and my coaching services for 3 months post-consultation. ",
  },
  {
    href: "#",
    title: "Book me to speak",
    description: "Here are some of the niche areas I speak on: - Power of Consistency, - Building a Personal Brand for Entrepreneurs, Founders, CEOs, Freelancers. - The Magic of StoryTelling. - Audacity as an Important Ingredient for Success",
  },
  {
    href: "#",
    title: "Managing LinkedIn Accounts",
    description: "You are good at what you do, now people need to know your name.",
  },
  {
    href: "#",
    title: "100 Day Visibility Playbook (E-Book)",
    description: "This is a 5-in-1 E-Book that takes you from invisible to visible in 100 Days. It has worked for me and I am very certain that it'll work for you too.",
  },
  {
    href: "#",
    title: "Business Besties Tribe",
    description: "This is an intentional community for business owners to grow their businesses by gaining knowledge through various live sessions on legal essentials of business, finance and business managemnet, marketing and sales, pitching secrets, Meta Ads, marketing gameplan, pricing techniques. A detailedcontent prompt business calendar.",
  },
]

export function Services() {
  return (
    <Section id="services" title="What I Do / Services">
      <div className="space-y-6">
        {services.map((service) => (
          <article key={service.title} className="editorial-service">
            <div
              className="editorial-service-art"
              role="img"
              aria-label="Service image placeholder"
            >
              <span>Image here</span>
            </div>
            <div className="editorial-row-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a className="editorial-service-more" href={service.href}>
                More
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
