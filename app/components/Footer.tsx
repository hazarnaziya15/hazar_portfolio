import { Instagram, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#11100f] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              Hazar Digital
            </h3>
            <p className="text-stone-400 mb-5 max-w-md">
              Independent digital marketing strategy, SEO, paid media, content, and analytics support
              for teams that want clearer growth decisions.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-md flex items-center justify-center hover:bg-emerald-800 transition-colors duration-200 cursor-pointer"
                    aria-label={item.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Sections</h4>
            <ul className="space-y-2">
              {[
                { name: 'Focus', href: '#services' },
                { name: 'Process', href: '#process' },
                { name: 'About', href: '#about' },
                { name: 'Work', href: '#portfolio' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-stone-400 hover:text-white transition-colors duration-200 cursor-pointer">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="flex items-start space-x-3">
              <Mail size={20} className="text-emerald-700 mt-1 flex-shrink-0" />
              <a href="mailto:hello@hazardigital.com" className="text-stone-400 hover:text-white transition-colors duration-200 cursor-pointer">
                hello@hazardigital.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-stone-500">
          <p>&copy; {currentYear} Hazar Digital. Independent digital marketing expert.</p>
        </div>
      </div>
    </footer>
  );
}
