import { Truck, Shield, RefreshCcw, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Worldwide Delivery",
    description: "Serving 50+ countries. Free shipping on orders $149+.",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "100% secure payment with SSL encryption.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "30-day return policy for unworn items.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated customer support via WhatsApp & email.",
  },
];

export default function ShippingBanner() {
  return (
    <section className="py-12 md:py-16 border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-stone-100 flex items-center justify-center">
                <feature.icon size={20} className="text-stone-600" />
              </div>
              <h3 className="text-sm font-semibold text-stone-800 mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
