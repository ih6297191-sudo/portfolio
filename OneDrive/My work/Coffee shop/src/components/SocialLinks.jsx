const instagramUrl = 'https://www.instagram.com/thebeanhouse_standard?lqvp=MWhweGZoNDZrcTQzcw=='

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="icon-fill" cx="18" cy="6" r="1" /></svg>
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="facebook-path" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" /></svg>
}

export default function SocialLinks() {
  return (
    <div className="socials">
      <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Visit Bean House on Instagram"><InstagramIcon /></a>
      <span className="social-placeholder" aria-label="Facebook link coming soon" title="Facebook link coming soon"><FacebookIcon /></span>
    </div>
  )
}
