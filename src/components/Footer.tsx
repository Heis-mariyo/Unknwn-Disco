import Link from 'next/link';

export function Footer() {
  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'CREATORS', path: '/creators' },
    { name: 'JOIN', path: '/join' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <footer className="border-t border-un-border bg-un-bg px-[5%] pt-16 pb-20 lg:pb-24 text-un-text-gray">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Colophon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-un-border pb-14 gap-10">
          <div className="md:col-span-5 space-y-4">
            <span className="font-mono text-[11px] tracking-widest uppercase text-un-teal block">
              COLOPHON // UNKNWN DISCO ARCHIVE
            </span>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-snug max-w-md">
              Where underground voices become luminous cultural landmarks.
            </p>
            <p className="font-mono text-xs text-un-text-gray">
              DIRECT DESK:{' '}
              <a
                href="mailto:hello@unknwndisco.com"
                className="text-white hover:text-un-teal underline underline-offset-4"
              >
                hello@unknwndisco.com
              </a>
            </p>
          </div>

          <div className="md:col-span-3 md:border-l md:border-un-border md:pl-8">
            <h4 className="font-mono text-[11px] tracking-widest uppercase text-un-purple-light mb-4">
              DIRECTORY
            </h4>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 font-mono text-xs">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-un-text-gray-light hover:text-un-teal transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:border-l md:border-un-border md:pl-8">
            <h4 className="font-mono text-[11px] tracking-widest uppercase text-un-purple-light mb-4">
              CHANNELS
            </h4>
            <div className="flex flex-wrap gap-2">
              {['TWITTER', 'INSTAGRAM', 'YOUTUBE', 'SOUNDCLOUD'].map((ch) => (
                <a
                  key={ch}
                  href="#"
                  className="px-3 py-1.5 border border-un-border font-mono text-[11px] text-un-text-gray-light hover:bg-un-teal hover:text-un-bg hover:border-un-teal transition-colors"
                >
                  {ch} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Compressed Poster Wordmark */}
        <div className="py-8 border-b border-un-border overflow-hidden select-none">
          <div className="font-poster text-[15vw] md:text-[12vw] leading-[0.85] tracking-tight text-white text-center">
            UNKNWN <span className="text-un-purple">DISCO</span>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[11px] text-un-text-gray">
          <span>© {new Date().getFullYear()} UNKNWN DISCO. ALL RIGHTS RESERVED.</span>
          <span>CAT. NO. UD-01 // VISIBILITY • ENERGY • CULTURE</span>
        </div>
      </div>
    </footer>
  );
}
