const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    description: 'Perfect for students and solo freelancers starting out.',
    featured: false,
    cta: 'Start Free Trial',
    type: 'trial',
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/mo',
    description: 'For serious freelancers who need unlimited boards and advanced analytics.',
    featured: true,
    cta: 'Get Started',
    type: 'trial',
  },
  {
    name: 'Agency',
    price: '$29',
    period: '/mo',
    description: 'For small teams that need collaboration tools and priority support.',
    featured: false,
    cta: 'Contact Sales',
    type: 'sales',
  },
];

export default function Pricing({ openDemoModal }) {
  return (
    <section id="pricing" className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Simple, transparent pricing.</h2>
          <p className="text-sm text-gray-400 mb-8">Note: These are fictional prices for demonstration purposes. Contact me for a real pricing page.</p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Choose the plan that fits your workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan) => {
            const isFeatured = plan.featured;
            return (
              <div
                key={plan.name}
                className={`relative p-10 rounded-2xl transition-colors duration-300 ${
                  isFeatured
                    ? 'bg-[#111111] border border-white/10 shadow-window scale-[1.02] z-10'
                    : 'bg-[#111111] border border-white/10 hover:border-white/20'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-10">
                  <span className="text-4xl lg:text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm">{plan.period}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-10">{plan.description}</p>
                <button
                  onClick={openDemoModal}
                  className={`w-full py-4 rounded-xl font-semibold text-base transition-colors duration-200 cursor-pointer active:scale-95 ${
                    isFeatured
                      ? 'bg-white text-black hover:bg-gray-100'
                      : 'bg-[#0A0A0A] border border-white/10 text-white hover:bg-white/5 hover:border-white/20'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
