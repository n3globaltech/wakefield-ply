const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/wakefield.ply/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@wakefieldplywood8841", icon: "youtube" },
  { name: "Facebook", href: "https://www.facebook.com/wakefieldcraft/#", icon: "facebook" },
] as const;

export function SocialLinks() {
  return (
    <div className="flex items-center gap-3" aria-label="Social media">
      {socialLinks.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-black transition-opacity hover:opacity-60"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            {icon === "instagram" && (
              <>
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.7" r="1.2" />
              </>
            )}
            {icon === "youtube" && (
              <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.3V8.7l5.7 3.3L10 15.3Z" />
            )}
            {icon === "facebook" && (
              <path d="M14 21v-8h2.7l.4-3.1H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3.1h2.6v8H14Z" />
            )}
          </svg>
        </a>
      ))}
    </div>
  );
}
