export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B]/80 backdrop-blur-xl py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-gray-400 text-sm leading-relaxed">
            This is a conceptual demo project. If you need a high-converting landing page like this for your
            startup, hire{' '}
            <a
              href="https://cyber-yagami-v2.vercel.app/"
              className="text-white hover:text-gray-200 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cyber Yagami
            </a>
            .
          </div>
          <div className="flex gap-4">
            <a
              href="https://cyber-yagami-v2.vercel.app/"
              className="text-sm text-gray-400 hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit my Portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
