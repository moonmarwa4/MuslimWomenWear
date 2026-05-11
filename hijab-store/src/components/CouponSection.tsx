export default function CouponSection() {
  const coupons = [
    { amount: '$10', condition: 'Order $100', code: 'MODESTA10' },
    { amount: '$30', condition: 'Order $200', code: 'MODESTA30' },
    { amount: '$50', condition: 'Order $300', code: 'MODESTA50' },
    { amount: '$100', condition: 'Order $500', code: 'MODESTA100' },
  ];

  return (
    <section className="bg-gradient-to-r from-pink-50 via-pink-100 to-pink-50 py-8 border-y border-pink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-sm font-bold uppercase tracking-widest text-pink-800 mb-6">
          Exclusive Coupons
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {coupons.map((coupon) => (
            <div
              key={coupon.code}
              className="relative bg-white border-2 border-dashed border-pink-300 rounded-lg p-4 text-center hover:border-pink-500 hover:shadow-md transition-all group"
            >
              <div className="text-2xl sm:text-3xl font-bold text-pink-600 mb-1">{coupon.amount}</div>
              <div className="text-xs text-warm-gray mb-2">OFF on {coupon.condition}</div>
              <div className="inline-block px-3 py-1 bg-pink-900 text-white text-[10px] font-bold tracking-wider rounded-sm">
                CODE: {coupon.code}
              </div>
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-pink-300 group-hover:bg-pink-500 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
