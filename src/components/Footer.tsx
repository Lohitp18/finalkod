import { Facebook, Instagram, Youtube, Globe, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-tr from-yellow-900 via-red-900 to-amber-800 text-white py-14">
      {/* Soft glowing background circles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-20 left-10 w-72 h-72 bg-yellow-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center space-y-8">
        {/* Title Section */}
        <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-yellow-300 via-orange-200 to-yellow-100 bg-clip-text text-transparent drop-shadow-lg tracking-wide">
          Kesarad Onji Dina
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-yellow-100/90 leading-relaxed">
          A celebration of Tulunadu’s rich traditions and heritage — proudly
          organized by the Department of Information Science & Engineering and
          TechGeekz, Alva’s Institute of Engineering & Technology.
        </p>

        {/* Contact Info */}
        <div className="mt-6 space-y-3 text-yellow-100">
          <div className="flex items-center justify-center space-x-2">
            <Mail className="w-5 h-5 text-yellow-300" />
            <span>lohitpatgar9355@gmail.com</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <Phone className="w-5 h-5 text-yellow-300" />
            <span>+91 6362937234</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <Globe className="w-5 h-5 text-yellow-300" />
            <span>Alva’s Institute of Engineering & Technology</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center space-x-5 mt-8">
          {[
            { Icon: Facebook, link: "#" },
            { Icon: Instagram, link: "#" },
            { Icon: Youtube, link: "#" },
            { Icon: Globe, link: "#" },
          ].map(({ Icon, link }, i) => (
            <a
              key={i}
              href={link}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all hover:scale-110 hover:shadow-lg backdrop-blur-sm"
            >
              <Icon className="w-6 h-6 text-yellow-100" />
            </a>
          ))}
        </div>

        {/* Divider & Copyright */}
        <div className="mt-10 border-t border-yellow-100/20 pt-5">
          <p className="text-sm text-yellow-200/80">
            © 2025 Department of ISE, Alva’s Institute of Engineering & Technology.
            <br />
            Made with ❤️ by TechGeekz.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
