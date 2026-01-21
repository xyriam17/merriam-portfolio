import { Instagram, Facebook, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white py-12">
      <div className="container-narrow section-padding !py-0 bg-black">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#home">
              <img 
                src="/MERRIAM copy.png" 
                alt="Merriam Logo" 
                className="h-16 w-auto"
              />
            </a>
            <p className="text-white/70 text-sm mt-2">
              Go High Level Specialist & Web Designer
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/salas_m05"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://www.facebook.com/merriam.albino.salas"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
            >
              <Facebook size={18} />
            </a>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors ml-4"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Merriam Mae A. Salas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
