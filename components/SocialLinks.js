import site from '@/data/site.json'

// LinkedIn, Google Scholar and email, with icons. Used in the header (icons only)
// and the footer (icons + labels). URLs and the email address live in data/site.json.
const icons = {
  linkedin: (
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  ),
  scholar: (
    <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
  ),
  email: (
    <path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm10 8.2L2.4 6v.3L12 14.4l9.6-8.1V6L12 12.2z" />
  ),
}

function items() {
  return [
    ...site.links.map((l) => ({ ...l, external: true })),
    { label: 'Email', icon: 'email', url: `mailto:${site.email}`, text: site.email },
  ]
}

export default function SocialLinks({ variant = 'icons', className = '' }) {
  return (
    <ul className={`flex items-center ${variant === 'icons' ? 'gap-4' : 'flex-wrap gap-x-6 gap-y-3'} ${className}`}>
      {items().map((it) => (
        <li key={it.label}>
          <a
            href={it.url}
            {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={it.label}
            title={it.label}
            className="flex items-center gap-2 opacity-75 hover:opacity-100 transition-opacity"
          >
            <svg className="w-[1.15rem] h-[1.15rem] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              {icons[it.icon]}
            </svg>
            {variant === 'labels' && <span className="type-small">{it.text || it.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
