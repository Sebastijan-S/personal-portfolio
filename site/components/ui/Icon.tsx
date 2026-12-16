export type IconName = 'arrow' | 'email' | 'linkedin' | 'github' | 'instagram';

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'arrow' && <path d="M5 12h14m-6-6 6 6-6 6" />}
    {name === 'email' && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>}
    {name === 'linkedin' && <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" /></>}
    {name === 'github' && <><path d="M8.5 20.5c-5 1.5-5-2.5-7-3M15.5 22v-4a3.5 3.5 0 0 0-1-2.8c3.4-.4 7-1.7 7-7.5a5.8 5.8 0 0 0-1.6-4c.2-.9.2-2-.2-3.2 0 0-1.3-.4-4.2 1.5a14 14 0 0 0-7.5 0C5.2.1 3.9.5 3.9.5c-.4 1.2-.4 2.3-.2 3.2a5.8 5.8 0 0 0-1.6 4c0 5.8 3.6 7.1 7 7.5a3.5 3.5 0 0 0-1 2.8v4" transform="translate(2 2) scale(.82)" /></>}
    {name === 'instagram' && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>}
  </svg>;
}
