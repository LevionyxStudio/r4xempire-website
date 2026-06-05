import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-amber-500/20 py-12 px-4 md:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* COLUMN 1 — Branding */}
          <div className="flex flex-col text-center md:text-left">
            <h2 className="text-xl font-bold">
              <span className="text-amber-500">R4X</span> <span className="text-white">EMPIRE</span>
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Push BR & CS ranks to the limit.
            </p>
            <p className="text-gray-600 text-xs mt-1">
              🇮🇳 Free Fire Guild • IND Server
            </p>
          </div>

          {/* COLUMN 2 — Quick Links */}
          <div className="flex flex-col text-center">
            <h3 className="text-amber-500 text-xs tracking-widest font-bold mb-3">
              NAVIGATION
            </h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="/" className="text-gray-400 hover:text-amber-500 transition text-sm">Home</Link></li>
              <li><Link href="/members" className="text-gray-400 hover:text-amber-500 transition text-sm">Members</Link></li>
              <li><Link href="/recruitment" className="text-gray-400 hover:text-amber-500 transition text-sm">Recruitment</Link></li>
            </ul>
          </div>

          {/* COLUMN 3 — Join Us */}
          <div className="flex flex-col text-center md:text-right">
            <h3 className="text-amber-500 text-xs tracking-widest font-bold mb-3">
              JOIN US
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Looking for active BR & CS pushers
            </p>
            <div className="flex flex-col gap-1 text-gray-500 text-xs items-center md:items-end">
              <span>✦ Min Level 40</span>
              <span>✦ Active Daily</span>
              <span>✦ BR or CS Pusher</span>
            </div>
            <Link href="/recruitment" className="text-amber-500 text-sm hover:underline mt-3 inline-block">
              Apply Now →
            </Link>
          </div>
          
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-amber-500/10 mt-8 pt-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs text-center md:text-left">
            © 2026 R4X EMPIRE. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-600 hover:text-amber-500 text-xs transition">Discord</a>
            <a href="#" className="text-gray-600 hover:text-amber-500 text-xs transition">YouTube</a>
            <a href="#" className="text-gray-600 hover:text-amber-500 text-xs transition">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
