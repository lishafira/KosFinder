import React from 'react';

const Footer = () => {
  const MapMarkerIcon = () => (
    <svg 
      className="w-4 h-4 inline-block align-middle"
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  );

  const PhoneIcon = () => (
    <svg 
      className="w-4 h-4 inline-block align-middle"
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1zM12 3v10l3-3h6V3h-9z"/>
    </svg>
  );

  const EnvelopeIcon = () => (
    <svg 
      className="w-4 h-4 inline-block align-middle"
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  );



  return (
    <footer className="bg-[#1f2937] text-white p-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 ">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-bold mb-4">KosFinder</h3>
            <p className="text-gray-300 mb-4">
              Platform Penemu Kos Terbaik Sesuai Kebutuhanmu!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="list-none p-0 m-0 space-y-2">
              <li className="mb-2">
                <a
                  href="/"
                  className="text-gray-300 no-underline hover:text-white transition-colors duration-300"
                >
                  Beranda
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="/about"
                  className="text-gray-300 no-underline hover:text-white transition-colors duration-300"
                >
                  Tentang Kami
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="/kos"
                  className="text-gray-300 no-underline hover:text-white transition-colors duration-300"
                >
                  Cari Kos
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="/contact"
                  className="text-gray-300 no-underline hover:text-white transition-colors duration-300"
                >
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <div>
              <div className="flex items-center gap-2 mb-2 text-gray-300">
                <MapMarkerIcon />
                <span>Bandung, Indonesia</span>
              </div>
              <div className="flex items-center gap-2 mb-2 text-gray-300">
                <PhoneIcon />
                <span>+62 123 4567 890</span>
              </div>
              <div className="flex items-center gap-2 mb-2 text-gray-300">
                <EnvelopeIcon />
                <span>info@kosfinder.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} KosFinder. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
