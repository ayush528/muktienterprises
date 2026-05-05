import { ShieldCheck, Users, BadgeIndianRupee, Wrench } from 'lucide-react';

const values = [
  {
    icon: ShieldCheck,
    title: 'Trusted Quality',
    description: 'We stock dependable plumbing and hardware products from trusted brands at fair prices.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Every enquiry is handled with practical advice, quick follow-up, and friendly service.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Value for Money',
    description: 'We focus on the right product for the job so customers get durable results without overspending.',
  },
  {
    icon: Wrench,
    title: 'Service Support',
    description: 'Along with products, we help customers book plumbers, electricians, and callbacks when needed.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <section className="mb-12 rounded-3xl bg-gradient-to-r from-blue-700 to-blue-600 px-6 py-10 text-white sm:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">About Mukti Enterprises</p>
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">A dependable destination for plumbing and hardware needs.</h1>
        <p className="max-w-3xl text-sm leading-7 text-blue-100 sm:text-base">
          Mukti Enterprises serves homeowners, contractors, and businesses with quality plumbing items,
          fittings, valves, and essential hardware. Our goal is simple: provide the right products, reliable
          guidance, and quick service support whenever customers need help.
        </p>
      </section>

      <section className="mb-12 grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Our Story</h2>
          <div className="space-y-4 text-sm leading-7 text-gray-600 sm:text-base">
            <p>
              What began as a neighborhood hardware supplier has grown into a trusted local business for plumbing,
              fittings, repair items, and practical service support. We understand that customers often need quick
              answers and reliable materials, especially when a repair cannot wait.
            </p>
            <p>
              That is why we focus on helpful recommendations, genuine products, and fast response for service
              requests. Whether you are fixing a small leak, sourcing material for a bigger project, or booking a
              technician, our team works to make the process easy and dependable.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
          <h3 className="mb-4 text-xl font-bold text-gray-800">Why customers choose us</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>• Wide range of plumbing and hardware essentials</li>
            <li>• Quick assistance for product and service enquiries</li>
            <li>• Helpful support for plumbers, electricians, and callbacks</li>
            <li>• Honest pricing and dependable customer experience</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-bold text-gray-800">Our Values</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {values.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <Icon className="mb-4 h-9 w-9 text-brand-600" />
              <h3 className="mb-2 text-lg font-semibold text-gray-800">{title}</h3>
              <p className="text-sm leading-6 text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
