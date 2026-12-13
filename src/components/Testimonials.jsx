const testimonials = [
  {
    quote: 'TaskFlow completely changed how I handle my freelance projects. I haven\'t missed a deadline since.',
    author: 'Sarah J., Web Designer',
  },
  {
    quote: 'The cleanest UI I\'ve ever used. It just gets out of your way and lets you work.',
    author: 'Alex M., Startup Founder',
  },
];

export default function Testimonials() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl bg-white/5 text-gray-400 flex items-center justify-center mb-6">
                <span className="text-xl">"</span>
              </div>
              <p className="text-lg text-white leading-relaxed mb-6">{t.quote}</p>
              <p className="text-gray-400 text-sm font-medium">{t.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
