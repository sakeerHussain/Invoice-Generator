import {
  FacebookIcon,
  XIcon,
  YouTubeIcon,
  LinkedInIcon,
  GitHubIcon,
} from '@/components/ui/icons';

const USE_LINKS = [
  'Invoice Template',
  'Credit Note Template',
  'Quote Template',
  'Purchase Order Template',
];

const RESOURCE_LINKS = [
  'Invoicing Guide',
  'Help',
  'Sign In',
  'Sign Up',
  'Release Notes',
  'Developer API',
];

const LEGAL_LINKS = ['Terms of Service', 'Privacy Policy', 'Cookie Settings'];

const SOCIAL_ICONS = [
  { Icon: FacebookIcon, label: 'Facebook' },
  { Icon: XIcon,        label: 'X (Twitter)' },
  { Icon: YouTubeIcon,  label: 'YouTube' },
  { Icon: LinkedInIcon, label: 'LinkedIn' },
  { Icon: GitHubIcon,   label: 'GitHub' },
];

/**
 * Footer
 * Three-column footer matching the Invoice-Generator.com footer.
 */
export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-16">
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ── Column 1 — Use Invoice Generator ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-700 mb-4">
              Use Invoice Generator
            </h4>
            <ul className="space-y-2">
              {USE_LINKS.map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 2 — Resources ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-700 mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              {RESOURCE_LINKS.map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3 — Copyright + Social + Legal ── */}
          <div>
            <p className="text-sm text-gray-500 mb-4">
              © 2012-2026 Invoice-Generator.com
            </p>

            <div className="flex items-center gap-3 mb-5">
              {SOCIAL_ICONS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>

            <ul className="space-y-1">
              {LEGAL_LINKS.map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}
