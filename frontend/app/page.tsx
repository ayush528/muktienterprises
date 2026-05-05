import Image from 'next/image';
import Link from 'next/link';
import { Wrench, Zap, Phone, Shield, Clock, Star, MapPin, CheckCircle, Quote } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import ServiceCard from '@/components/ui/ServiceCard';
import { fetchSiteContent, fetchCategories, fetchFeatured } from '@/lib/api';
import { Category, Product, SiteContent } from '@/types';

async function getData() {
  try {
    const [content, categories, featured] = await Promise.allSettled([
      fetchSiteContent(),
      fetchCategories(),
      fetchFeatured(),
    ]);

    return {
      content: content.status === 'fulfilled' ? (content.value as SiteContent) : {},
      categories: categories.status === 'fulfilled' ? (categories.value as Category[]) : [],
      featured: featured.status === 'fulfilled' ? (featured.value as Product[]) : [],
    };
  } catch {
    return { content: {}, categories: [], featured: [] };
  }
}

const trustPoints = [
  {
    icon: Shield,
    title: 'Quality Assured',
    desc: 'All products sourced from trusted brands and manufacturers.',
  },
  {
    icon: Clock,
    title: 'Fast Service',
    desc: 'Quick response and same-day service availability.',
  },
  {
    icon: CheckCircle,
    title: 'Expert Team',
    desc: 'Certified plumbers and electricians at your service.',
  },
  {
    icon: Star,
    title: '500+ Happy Customers',
    desc: 'Trusted by homes and businesses across the region.',
  },
];

const testimonials = [
  {
    name: 'Ravi Sharma',
    text: 'Great product range and fast doorstep support. Their plumber solved our leakage issue the same day.',
  },
  {
    name: 'Pooja Verma',
    text: 'We buy fittings and valves regularly from Mukti Enterprises. Good pricing and genuine quality every time.',
  },
  {
    name: 'Aman Gupta',
    text: 'Quick callback, polite staff, and reliable electrician support. Highly recommended for household needs.',
  },
];

export default async function HomePage() {
  const { content, categories, featured } = await getData();
  const heroTitle = content.hero_title || 'Quality Plumbing & Hardware';
  const heroSubtitle =
    content.hero_subtitle ||
    'Trusted supplier for pipes, fittings, valves and more. Book a plumber or electrician today.';

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 px-4 py-16 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{heroTitle}</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100 sm:text-xl">{heroSubtitle}</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="rounded-xl bg-orange-500 px-8 py-3 text-lg font-bold text-white transition-colors hover:bg-orange-600"
            >
              Browse Products
            </Link>
            <Link
              href="/services"
              className="rounded-xl border border-white/30 bg-white/10 px-8 py-3 text-lg font-bold text-white transition-colors hover:bg-white/20"
            >
              Book a Service
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Our Services</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <ServiceCard
            icon={Wrench}
            title="Contact Plumber"
            description="Expert plumbing repairs and installations at your doorstep."
            href="/services?type=plumber"
            color="bg-blue-600"
          />
          <ServiceCard
            icon={Zap}
            title="Contact Electrician"
            description="Reliable electrical services for home and business."
            href="/services?type=electrician"
            color="bg-orange-500"
          />
          <ServiceCard
            icon={Phone}
            title="Request Callback"
            description="Leave your number and we'll call you back within the hour."
            href="/services?type=callback"
            color="bg-green-600"
          />
        </div>
      </section>

      {categories.length > 0 ? (
        <section className="bg-gray-50 px-4 py-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Shop by Category</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
                >
                  {cat.image_url ? (
                    <div className="relative mx-auto mb-3 h-16 w-16 overflow-hidden rounded-xl">
                      <Image src={cat.image_url} alt={cat.name} fill className="object-cover" sizes="64px" />
                    </div>
                  ) : (
                    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50">
                      <Wrench className="h-8 w-8 text-blue-400" />
                    </div>
                  )}
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-700">{cat.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {featured.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
            <Link href="/products" className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-blue-700 px-4 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-2xl font-bold">Why Choose Mukti Enterprises?</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-1 text-lg font-bold">{title}</h3>
                <p className="text-sm text-blue-100">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">What Our Customers Say</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <Quote className="mb-4 h-8 w-8 text-orange-400" />
                <p className="mb-4 text-sm leading-relaxed text-gray-600">“{testimonial.text}”</p>
                <p className="font-semibold text-gray-800">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 text-center">
        <div className="mx-auto max-w-2xl">
          <MapPin className="mx-auto mb-3 h-10 w-10 text-orange-500" />
          <h2 className="mb-2 text-2xl font-bold text-gray-800">Visit Our Store</h2>
          <p className="mb-4 text-gray-500">
            {content.contact_address ||
              'Visit us at our store for the best deals on plumbing and hardware items.'}
          </p>
          <p className="mb-6 font-medium text-gray-600">
            {content.business_hours || 'Mon–Sat: 9AM–7PM | Sunday: 10AM–4PM'}
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-xl bg-blue-600 px-8 py-3 font-bold text-white transition-colors hover:bg-blue-700"
          >
            Get Directions / Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
