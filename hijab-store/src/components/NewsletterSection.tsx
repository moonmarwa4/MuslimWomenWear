'use client';

import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-12 bg-gradient-to-r from-pink-50 via-pink-100 to-pink-50 border-t border-pink-200">
      <div className="max-w-2xl mx-auto px-4 text-center">
        {subscribed ? (
          <div className="animate-fade-in">
            <p className="text-2xl font-bold text-pink-700 mb-2">Thank You! 💕</p>
            <p className="text-sm text-warm-gray">Check your inbox for your 10% discount code.</p>
          </div>
        ) : (
          <>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              Subscribe and Get <span className="text-pink-600">10% OFF</span>
            </h3>
            <p className="text-sm text-warm-gray mb-2">CODE: SUB10</p>
            <p className="text-xs text-warm-gray mb-6">Join our community for exclusive offers and new arrival updates</p>
            <form onSubmit={handleSubmit} className="flex gap-0 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-3 border border-pink-200 border-r-0 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-pink-600 text-white text-sm font-semibold uppercase tracking-wider hover:bg-pink-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
