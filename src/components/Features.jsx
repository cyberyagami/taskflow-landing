import { CheckSquare, Clock, Users } from 'lucide-react';

const features = [
  {
    icon: CheckSquare,
    title: 'Zero Clutter',
    body: 'A clean, minimalist interface that helps you focus on what matters, not on managing the app.',
  },
  {
    icon: Clock,
    title: 'Smart Deadlines',
    body: 'Intelligent reminders and priority tagging so you never miss a client delivery again.',
  },
  {
    icon: Users,
    title: 'Seamless Sync',
    body: 'Access your boards from desktop and mobile, so you can work from anywhere in the world.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Why TaskFlow?</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Everything you need to run your freelance business, without the noise.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="glass-card group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 text-gray-400 flex items-center justify-center mb-8 group-hover:bg-white/10 group-hover:text-white transition-colors">
                <feature.icon size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
