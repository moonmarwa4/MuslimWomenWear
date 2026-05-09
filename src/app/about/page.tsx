import Link from "next/link";
import { Heart, Sparkles, Globe, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1583234944037-2845bfa6f2e9?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-stone-900/60" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center text-center">
          <div>
            <h1
              className="text-4xl md:text-5xl font-serif text-white mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Our Story
            </h1>
            <p className="text-stone-300 max-w-lg mx-auto">
              Modest fashion rooted in faith, designed with love.
            </p>
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
        <span className="inline-block px-4 py-1.5 bg-stone-100 text-stone-600 text-xs tracking-wider uppercase rounded-full mb-6">
          Who We Are
        </span>
        <h2
          className="text-3xl md:text-4xl font-serif text-stone-800 mb-6 leading-snug"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Modest. Elegant. Unmistakably Yours.
        </h2>
        <p className="text-stone-500 leading-relaxed mb-6 max-w-2xl mx-auto">
          At Noor Collection, we believe that modesty and elegance go hand in
          hand. Our journey began with a simple vision: to create beautiful,
          high-quality modest fashion that empowers Muslim women to express
          their faith with confidence and style.
        </p>
        <p className="text-stone-500 leading-relaxed max-w-2xl mx-auto">
          Every piece in our collection is thoughtfully designed with attention
          to fabric quality, comfort, and timeless aesthetics. From flowing
          abayas to premium hijabs, we curate modest fashion that transcends
          trends and celebrates the beauty of modesty.
        </p>
      </div>

      {/* Values */}
      <div className="bg-stone-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl font-serif text-stone-800 text-center mb-12"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Faith-Inspired",
                description:
                  "Every design is rooted in our love for modesty and faith. We create pieces that honor your values.",
              },
              {
                icon: Sparkles,
                title: "Premium Quality",
                description:
                  "We source the finest fabrics and ensure meticulous craftsmanship in every stitch and detail.",
              },
              {
                icon: Globe,
                title: "Global Community",
                description:
                  "We serve sisters in 50+ countries, uniting a global community through modest fashion.",
              },
              {
                icon: Users,
                title: "Empowerment",
                description:
                  "Our mission is to empower Muslim women to feel confident, beautiful, and true to themselves.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-8 text-center shadow-sm border border-stone-100"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-stone-100 flex items-center justify-center">
                  <Icon size={24} className="text-stone-600" />
                </div>
                <h3 className="text-base font-semibold text-stone-800 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Founder Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square rounded-2xl overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=800&q=80)",
              }}
            />
          </div>
          <div>
            <span className="inline-block px-4 py-1.5 bg-stone-100 text-stone-600 text-xs tracking-wider uppercase rounded-full mb-6">
              Founder&apos;s Story
            </span>
            <h2
              className="text-3xl font-serif text-stone-800 mb-6"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              A Journey of Faith & Fashion
            </h2>
            <p className="text-stone-500 leading-relaxed mb-4">
              Noor Collection was born from a personal need — finding
              beautiful, well-made modest clothing that didn&apos;t compromise
              on style or quality. As a Muslim woman, I struggled to find
              pieces that truly reflected both my faith and my sense of
              fashion.
            </p>
            <p className="text-stone-500 leading-relaxed mb-4">
              What started as a small dream has grown into a beloved brand
              serving thousands of sisters worldwide. Every collection is
              designed with the same care and intention that inspired our very
              first piece.
            </p>
            <p className="text-stone-500 leading-relaxed mb-6">
              Our name, &quot;Noor&quot; meaning &quot;light&quot; in Arabic,
              represents the light we hope to bring into every
              sister&apos;s wardrobe — pieces that make you feel beautiful,
              confident, and connected to your faith.
            </p>
            <p className="text-sm font-medium text-stone-700 italic">
              — With love, The Noor Collection Team
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-stone-900 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="text-3xl md:text-4xl font-serif text-white mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Join Our Modest Fashion Community
          </h2>
          <p className="text-stone-400 mb-8 max-w-lg mx-auto">
            Discover timeless pieces crafted with love and faith. Shop our
            collection and become part of the Noor family.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/collections/abayas"
              className="inline-flex items-center px-8 py-3.5 bg-white text-stone-900 text-sm font-medium rounded-full hover:bg-stone-100 transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3.5 border border-white/30 text-white text-sm font-medium rounded-full hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
