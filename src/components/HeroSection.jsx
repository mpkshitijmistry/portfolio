import '../styles/HeroSection.css'

export default function HeroSection({ decorative = false }) {
  const Title = decorative ? 'div' : 'h1'
  return (
    <section className="hero" aria-labelledby={decorative ? undefined : 'name'} aria-hidden={decorative || undefined}>
      <div className="hero__edges">
        <span>INDEPENDENT PORTFOLIO</span>
        <span>VADODARA, INDIA</span>
      </div>
      <div className="hero__center">
        {/* Preserve the loader's original outlines and 4-unit line gap. */}
        <Title id={decorative ? undefined : 'name'} aria-label={decorative ? undefined : 'KSHITIJ MISTRY'}>
          <svg viewBox="0 0 400 80" aria-hidden="true">
            <path d="M0 0H25V30L44 0H73L46 38L74 80H43L25 49V80H0Z" />
          <path d="M139 26H115Q114 18 105 18Q97 18 97 23C97 32 140 26 140 54Q140 80 106 80Q71 80 71 52H96Q97 62 107 62Q115 62 115 57C115 48 72 54 72 25Q72 0 106 0Q139 0 139 26Z" />
          <path d="M144 0H169V29H188V0H213V80H188V51H169V80H144Z
                   M218 0H243V80H218Z M247 0H313V22H293V80H267V22H247Z
                   M317 0H342V80H317Z M375 0H400V51Q400 80 372 80H346V58H366Q375 58 375 49Z" />
          </svg>
          <svg viewBox="0 0 400 80" aria-hidden="true">
            <path d="M0 0H34L46 39L58 0H92V80H68V39L55 80H37L24 39V80H0Z M97 0H122V80H97Z" />
          <path transform="translate(55 0)" d="M139 26H115Q114 18 105 18Q97 18 97 23C97 32 140 26 140 54Q140 80 106 80Q71 80 71 52H96Q97 62 107 62Q115 62 115 57C115 48 72 54 72 25Q72 0 106 0Q139 0 139 26Z" />
          <path fillRule="evenodd" d="M195 0H261V22H241V80H215V22H195Z
                   M265 0H305Q334 0 334 27Q334 44 319 50L337 80H308L295 55H290V80H265Z
                   M290 20V36H300Q309 36 309 28Q309 20 300 20Z
                   M328 0H355L365 25L375 0H400L377 48V80H352V48Z" />
          </svg>
        </Title>
        <p>TECHNOLOGY, DESIGN &amp; EVERYTHING IN BETWEEN.</p>
      </div>
      <div className="hero__edges">
        <span>ALWAYS A WORK IN PROGRESS.</span>
        <span>EST. 2006</span>
      </div>
    </section>
  )
}
