"use client";

import { Mail, Phone, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. We will get back to you within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-stone-900/60" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center text-center">
          <div>
            <h1
              className="text-4xl md:text-5xl font-serif text-white mb-3"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Contact Us
            </h1>
            <p className="text-stone-300">
              We&apos;d love to hear from you. Get in touch!
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2
                className="text-2xl font-serif text-stone-800 mb-6"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Get in Touch
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed">
                Have a question about our products, shipping, or orders? Our
                team is here to help you find the perfect modest fashion pieces.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "support@noorcollection.com",
                  description: "We reply within 24 hours",
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "+1 (555) 123-4567",
                  description: "Chat with us directly",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+1 (555) 123-4567",
                  description: "Mon-Fri, 9am-6pm EST",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Worldwide Shipping",
                  description: "Serving 50+ countries",
                },
                {
                  icon: Clock,
                  label: "Business Hours",
                  value: "Mon — Fri, 9am — 6pm EST",
                  description: "Weekend: Email only",
                },
              ].map(({ icon: Icon, label, value, description }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-stone-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-stone-700">
                      {label}
                    </p>
                    <p className="text-sm text-stone-800">{value}</p>
                    <p className="text-xs text-stone-400">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-stone-50 rounded-2xl p-6 md:p-10">
              <h2
                className="text-2xl font-serif text-stone-800 mb-6"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-stone-600 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-stone-200 rounded-lg text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:border-transparent"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-stone-600 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-stone-200 rounded-lg text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-stone-600 mb-1.5"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-lg text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:border-transparent"
                  >
                    <option value="">Select a topic</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="shipping">Shipping & Delivery</option>
                    <option value="returns">Returns & Exchange</option>
                    <option value="wholesale">Wholesale & Collab</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-stone-600 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-lg text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:border-transparent resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 text-white text-sm font-medium rounded-full hover:bg-stone-800 transition-colors"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-stone-50 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl font-serif text-stone-800 text-center mb-10"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "How long does shipping take?",
                a: "Standard shipping takes 7-14 business days. Express shipping is available for 3-5 business days. Free shipping on orders over $149.",
              },
              {
                q: "What is your return policy?",
                a: "We offer a 30-day return policy for unworn items in original packaging. Please contact our support team to initiate a return.",
              },
              {
                q: "How do I find my size?",
                a: "Each product page includes a detailed size guide. If you're between sizes, we recommend sizing up for a more relaxed fit. You can also contact us for personalized sizing advice.",
              },
              {
                q: "Do you ship internationally?",
                a: "Yes! We ship to 50+ countries worldwide. Shipping rates and delivery times vary by location. Free shipping is available for orders over $149 to selected countries.",
              },
              {
                q: "Can I track my order?",
                a: "Absolutely! Once your order ships, you'll receive a tracking number via email so you can follow your package every step of the way.",
              },
            ].map(({ q, a }) => (
              <details
                key={q}
                className="bg-white rounded-xl border border-stone-100 overflow-hidden group"
              >
                <summary className="px-6 py-4 text-sm font-medium text-stone-700 cursor-pointer hover:text-stone-900 transition-colors list-none flex items-center justify-between">
                  {q}
                  <span className="text-stone-400 group-open:rotate-45 transition-transform text-lg">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-4 text-sm text-stone-500 leading-relaxed">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
