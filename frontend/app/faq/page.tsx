'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do you supply plumbing and hardware products for home use?',
    answer: 'Yes. We stock a wide range of products for everyday household repairs, maintenance, and new installations.',
  },
  {
    question: 'Can I book a plumber or electrician through the website?',
    answer: 'Yes. Visit the Services page, choose the required service type, and submit your request with your contact details.',
  },
  {
    question: 'How quickly do you respond to service requests?',
    answer: 'We aim to respond as quickly as possible during business hours, and urgent local requests are prioritized where available.',
  },
  {
    question: 'Do you offer WhatsApp support for product enquiries?',
    answer: 'Absolutely. You can contact us on WhatsApp for product availability, pricing, and general guidance.',
  },
  {
    question: 'Can I ask for a callback instead of calling directly?',
    answer: 'Yes. Select the callback option on the Services page and we will get in touch with you shortly.',
  },
  {
    question: 'Do you help with bulk or contractor orders?',
    answer: 'Yes. We can assist with repeat purchases and larger requirements for project or contractor needs.',
  },
  {
    question: 'What if the product I need is not listed online?',
    answer: 'Please contact us through the enquiry form or WhatsApp. Our offline inventory may include additional items not shown on the site.',
  },
  {
    question: 'Which areas do your technicians serve?',
    answer: 'Service availability depends on your location. Share your address in the request form and our team will confirm coverage.',
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-800">Frequently Asked Questions</h1>
        <p className="text-gray-500">Answers to common questions about products, support, and service bookings.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = open === index;

          return (
            <div key={faq.question} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <button
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-semibold text-gray-800">{faq.question}</span>
                <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen ? <div className="border-t border-gray-100 px-5 py-4 text-sm leading-6 text-gray-600">{faq.answer}</div> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
