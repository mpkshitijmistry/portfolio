# Project KM — Portfolio Development Rules

## Development workflow

- Build only one component or design element at a time.
- Implement only what is explicitly requested.
- Never generate an entire page independently.
- Never modify previously approved components without permission.
- Ask before installing additional dependencies.
- Stop after completing the requested task.

## Design philosophy

- Never use emojis anywhere in Project KM, including future components, headings, copy, navigation, buttons, fields, placeholders, validation, notifications and decoration. Minimal SVG arrows and functional monochromatic icons are permitted.
- Use inline SVG with currentColor and aria-hidden="true" for decorative icons, including all ME arrows. Never rely on emoji-prone Unicode symbols or platform icon fonts. Preserve ordinary punctuation and meaningful text.

- Prioritise originality and intentional design.
- Avoid generic AI-generated website aesthetics.
- Do not introduce gradients, glassmorphism, glowing effects, rounded cards or decorative elements unless explicitly requested.
- Follow the provided visual references closely.
- Pay attention to typography, spacing, alignment and proportions.
- Never add placeholder content without permission.

## Code standards

- Use reusable React components.
- Maintain clean and organised CSS.
- Ensure responsive layouts.
- Prioritise performance and accessibility.
- Avoid unnecessary dependencies and overengineering.
- Check for errors after every implementation.

## Current project

- Name: Project KM
- Framework: React + Vite
- Hosting: Vercel
- Owner: Kshitij Mistry
- Design direction: To be established incrementally through visual references.

## Official favicon and browser title

- Preserve the approved artwork in public/favicon.png exactly as supplied. The brick-red square contains a slanted cream angular exclamation mark with black hand-drawn doodles. Never add initials or lettering, redraw, recolour or crop it.
- Derive browser and Apple touch icons from the full square artwork. Keep the favicon exclusive to browser metadata and use “Kshitij Mistry — Portfolio” for the homepage title.

## SEO and public routes

- Keep the approved head metadata in shared/seo.js. The Vite plugin in build/seo.js emits static HTML heads for / (Kshitij Mistry — Portfolio), /me (About Me — Kshitij Mistry), /formal (Resume & Qualifications — Kshitij Mistry), /work (Selected Work — Kshitij Mistry) and /contact (Contact — Kshitij Mistry). Preserve each unique description. Vercel cleanUrls serves these HTML files directly. Page bodies still require React.
- Existing hash controls and bookmarks below are supported aliases. App.jsx replaces the fragment with the corresponding public path in the same history entry and updates metadata on navigation and history traversal. Share clean paths. Register new public pages in both internalPages and the metadata map only when implemented. Never include WORK, API endpoints or decorative content in the sitemap.
- Keep one primary heading, main landmark and named navigation per rendered page. Retain meaningful accessible labels for SVG typography, links and controls. Exclude decorative copies and looping heroes from the accessibility tree. Preserve the visual design, all animation timing, contact backend and audio.
- Maintain accurate Schema.org WebSite, ProfilePage, WebPage and ContactPage JSON-LD with verified Person facts only. Keep private details, contact credentials and unsupported claims out of all public metadata. Use matching Open Graph and Twitter titles and descriptions. Add the approved 1200 × 630 PNG at public/images/social-preview.png and review its alt text in shared/seo.js before building. Without it, omit image tags and use a summary card.
- Keep development and preview HTML noindex, nofollow. Allow robots to read that directive. Only enable indexing with a confirmed public domain. In Vercel set SITE_ORIGIN for Production only to the exact HTTPS origin without a path or trailing slash. Ensure VERCEL_ENV is available as production during the build. Rebuild with npm run build and deploy only when authorised. This generates one canonical and og:url per route, dist/sitemap.xml and the Sitemap line in dist/robots.txt. Without both settings the build omits public URLs and sitemap and remains noindex.
- After launch check direct pages, canonical targets, robots.txt, sitemap.xml and social image responses on the confirmed host. Verify ownership and submit the sitemap in Google Search Console. Keep previews excluded. Never use localhost, a placeholder origin or an inferred deployment host for published URLs.

## Approved background

- The interactive grey and black zigzag background is approved and finalised.
- Do not modify its colours, geometry, spacing, animation, spring physics or implementation unless the user explicitly requests the change.
- Build all future components on top of the existing background.

## Mobile Phase 01 — Safari viewport and safe areas

- Keep viewport-fit=cover, normal pinch zoom and theme-color #888888 in the shared index.html template. Paint html #888888 before React mounts and leave body transparent so the fixed negative-z canvas remains visible. Safari controls its own toolbar appearance.
- Use --safe-top, --safe-right, --safe-bottom and --safe-left for text and controls. Keep the canvas, black navigation rail, expanded backdrop and angular sheets continuous. Never pad decorative surfaces away from the viewport edges. Match opening and returning hero clearance.
- On coarse pointers, use 100lvh as a minimum decorative height for the canvas and navigation backgrounds. Match the canvas drawing height to its CSS box. Retain 100dvh for the closing stage, svh scroll travel and the existing loop geometry. Preserve fixed control dimensions, playback and native scrolling.
- Check portrait and landscape with browser controls shown and collapsed on physical iPhone Safari. Chromium inset emulation cannot verify native toolbar tint, overscroll or momentum scrolling.

## Mobile Phase 01.1 — Decorative coverage and readable content

- A large viewport height alone does not paint above a fixed origin. Extend the canvas, rail and panel backdrop by the shared top and bottom bleed. On touch WebKit use at least 64 CSS pixels per edge as a paint allowance even with zero insets. This is not a toolbar measurement. Keep controls and menu content aligned to the actual safe area.
- Draw negative rows on the original grid and keep pointer coordinates relative to the viewport. Observe the canvas box, skip unchanged backing sizes and never repaint the pattern on scroll.
- Keep native document scrolling and pinch zoom. Safari may composite native tint or translucency outside the page's paintable region. Verify on a physical iPhone before claiming full coverage.

## Mobile Phase 02 — Controls and reading space

- Apply the mobile layout up to 600px wide and on coarse-pointer landscape screens up to 960px wide. Internal pages share 16px side padding. Never reserve a left column or reflow content on vinyl expansion.
- Keep HOME fixed at the safe left and 8px below the safe top, 72–80px by 44px. Use static page padding and document scroll padding to clear HOME and the player. Preserve the single document scroller.
- Use a 32–36px visual rail with a 44px wide toggle centred visually on the rail. The panel occupies 80% of the safe width remaining after the rail. Keep the canvas visible for backdrop inversion and temporarily hide and disable the underlying content and controls while open. Preserve Escape and scrollable short-screen navigation.
- Anchor the 80px vinyl at the lower left, half exposed at the safe edge. Expand to 12px inside with a 64 by 44px playback control alongside. Leave 8px above the safe bottom on internal pages and 40px on HOME for both hero captions. Hide the player visually during text entry without unmounting audio. Use immediate touch feedback and keep desktop controls unchanged.

## Mobile Phase 02.1 — Scroll stability

- Do not restore the Phase 01.1 moving reading clip, Visual Viewport listeners or scroll-time measurement of ordinary page content. Retain intentional one-time reveals and synchronized angular masks. Avoid changing document height on field focus or blur. Keep 322px of usable internal width at 390px with zero horizontal insets.
- On coarse pointers, reserve the large viewport height for the story stage. Match both hero copies using the Phase 03 dimensions. Preserve native momentum, scroll travel, keyboard endings and the forward-only reset. Keep mobile typography and marquee geometry independent of player expansion.
- Observe actual canvas box changes and pixel density. Avoid reconstructing the backing store on toolbar-only resize events. Never introduce continuous polling or blanket compositing hints to mask jitter.
- Compare production scroll profiles and desktop screenshots. Check every route, focused fields, rotating, fast direction changes, toolbar collapse and keyboard transitions on physical iPhone Safari before declaring native stability.

## Mobile Phase 03 — Homepage hero

- Use the Phase 02 phone breakpoints. Keep both HeroSection instances on the same stable CSS geometry. Portrait targets 81svh, capped to clear the fixed record on shorter screens. Give the original 5:1 word outlines 16px side clearance, preserve the tight line gap and balance the tagline. Landscape uses 100svh with stable space beside the expanded player.
- Reserve the player clearance once between the bottom labels and MY TOOLKIT. The opening and returning views must include the same visible portion of the toolkit. Reuse TechStack for the hidden-from-assistive-technology return without an ID, observer or entrance reveal. Translate the full closing viewport so the shorter hero never enters early. Keep the desktop hero, toolkit grid and forward reset unchanged.
- Check opening and returning positions with the player collapsed and expanded, five successive forward loops, reduced motion and matching desktop screenshots. Verify toolbar changes separately on a physical iPhone.

## Mobile Phase 04 — Rendering performance

- Profile production builds with matching viewport, insets, audio state and scroll sequences. Use at least five runs per critical range at normal and 4× CPU, reporting medians and spread. Separate trace overhead from frame tests. Compare all four desktop routes and intermediate masks. Chromium timing does not establish iPhone performance.
- Keep the angular edges and progress intervals exact. Reuse the fully covered polygon while both edges are outside the stage. Bind moving nodes once per effect, update both copies from the same progress and restore CSS defaults on cleanup or reduced motion. Avoid inherited per-frame properties on ancestors of SVG lettering and the decorative toolkit.
- Limit transform promotion to the two marquee strips on coarse pointers during their approach and travel. Release it outside that range. Preserve the complete return preview without IDs, observers or replayed reveals. Do not add continuous frames, idle polling or blanket layer promotion.
- Preserve full canvas resolution, touch behaviour and spring timing. Check idle draws and React commits, hidden/visible playback continuity, control interactions and at least twenty consecutive forward resets with stable heap, listeners and DOM. Check physical Safari separately before claiming device improvements.

## Mobile Phase 05 — Toolkit and angular scrolling

- At the Phase 02 breakpoints, use a filled six-column, nine-row portrait toolkit and twelve-column, ten-row landscape toolkit with 5px gaps. Keep React dominant, retain all 15 labels and monochrome logos and reuse the same grid in the returning hero. Mobile reveals use 350ms masks with 18ms stagger steps. Keep touch behaviour unchanged.
- Mobile overrides the earlier travel values below. Use 208svh for the portrait story and 125svh for closing, or 240svh and 145svh in landscape. Keyboard closing travel is 75svh or 87svh respectively. Overlap the grey handoff by 24svh only with motion enabled. Preserve the existing sheet intervals, return alignment, native scroll and static reduced-motion ending.
- Keep portrait manifesto and closing copy 16px from the sides with bottom clearance for the player. Reserve 168px on the left in landscape. Player expansion must not move the typography. Keep desktop compositions unchanged. Compare all four desktop routes and intermediate masks, and check native scrolling, safe areas and momentum on physical iPhone Safari.

## Mobile Phase 06 — Touch colour interactions

- Phase 06 extends the hover-only card rules below to deliberate touch presses. Match the existing cream and brick-red variants on the 15 toolkit cards, FORMAL projects and achievements. Keep them informational, without focus stops, click actions or lasting selection. Wait 65ms before showing card colour to filter quick swipes. Clear immediately on release.
- Use the actual pointer type across phones, tablets and hybrids. Suppress synthetic touch hover until real mouse movement or a mouse press. Preserve mouse hover, visible keyboard focus and keyboard activation. Keep navigation, HOME, vinyl, links, form actions and contextual homepage CTA feedback immediate. Preserve native single-tap activation and both synchronized typography layers.
- Keep one delegated passive gesture at a time. Cancel on movement over 8 CSS pixels, scrolling, a second pointer, cancellation, lost capture, route cleanup, page hiding or window blur. Never delay clicks, capture the pointer, prevent scrolling or intercept pinch zoom. Keep ME tap selection, form focus and checked values independent of transient feedback.
- Compare desktop routes and interaction states, repeated touches, 20 forward loops and normal and throttled frame distributions. Check Safari swipe cancellation, hybrid input and keyboard transitions on real hardware before claiming device verification.

## Mobile Phase 07 — Internal page layouts

- Keep ME, FORMAL and CONTACT refinements scoped to their page styles at the Phase 02 breakpoints. Preserve 16px side padding, 322px of reading width at 390px, static HOME and player clearance, native scrolling and the approved homepage and desktop layouts. Use the wider landscape arrangements only on coarse pointers from 620px through 960px.
- Centre the 4:5 ME placeholder at 76% of the column, capped at 264px. Preserve 44px capability targets and one stable panel sized by all entries. Use adjacent columns in wide phone landscape. Selection must never move the page or change panel height.
- Keep the original circular FORMAL photograph, bold ruled competencies, non-interactive projects and achievements, and original download and certificate destinations. Keep both actions at least 52px tall on phones.
- Preserve native 16px text entry, labelled controls, 48px choice rows, 44px direct email target and the full CONTACT form. Pair fields in wide phone landscape. Never change document spacing on focus. Use mocked responses for verification. Verify native keyboard, toolbar, orientation and safe-area behaviour separately on physical Safari.

## Mobile Phase 08 — Verification and design lock

- Phase 07 at 8c4aee5 is the physically approved baseline. Keep all existing desktop and mobile designs, interactions, scroll allocations, native zoom and audio locked. Record defects with reproduction evidence and severity. Obtain approval before a visible compromise. Keep the ME placeholder intact until explicitly requested.
- For regression checks, compare production builds across all four routes at 320×568, 375×667, 390×844, 393×852, 430×932, 768×1024, 844×390, 1024×768, 1280×720, 1440×900 and 1920×1080. Match pointer modality, focus, safe insets and record angle. Include intermediate scroll positions and interaction states. Run at least 30 mobile and 10 desktop forward loops after warm-up. Compare five or more runs at normal and 4× CPU, including tail timings, slow frames, main-thread work, commits and canvas draws.
- Phase 08 local checks found matching Chrome and Edge page heights with no horizontal overflow. Loop checks retained one canvas, one audio object and stable node and listener counts. Both browsers use Chromium. These results do not verify Firefox, WebKit, native Safari or real-user performance. The approved brick red on grey has limited contrast (1.45:1). Revisit accessibility with the owner before changing locked colours.
- Keep QA submissions mocked, exclude secrets from evidence and keep indexing disabled until separately approved. Local verification does not establish live Vercel routing or email delivery.

## Animation and interaction reference

- Monument.tv is the primary animation and interaction reference for this entire portfolio.
- Before implementing any future animation, transition, hover effect, click effect, reveal, navigation movement or micro-interaction, study the corresponding behaviour on [Monument.tv](https://monument.tv/) where accessible.
- Adapt its animation principles to our existing visual identity.
- Do not introduce generic animation presets or unrelated effects.
- Preserve all previously approved animations unless explicitly instructed otherwise.

## Interaction colour

- Navigation buttons and the arrow use immediate #B84A39 feedback on hover, keyboard focus and touch press. Selection never retains the accent.
- Toolkit cards use their assigned warm off-white or brick-red background on hover-capable devices only. Keep them informational.
- All unrelated controls, including the vinyl player controls, retain press-only #B84A39 feedback.
- Use `--color-accent` for buttons, navigation items, links and interactive icons. Use currentColor for icons.
- For press-only controls, apply the colour instantly on mouse, touch or keyboard press and restore the default immediately on release or cancellation. Never retain it for hover, focus, selection or toggle states. Do not use colour transitions or delayed resets.
- Keep the vinyl record and album artwork unchanged.

## Global HOME control

- Mount one reusable HomeButton in Layout above the vinyl player, flush left and fixed 24px from the top on standard screens. Reserve clearance on narrow screens. Never add page-specific HOME links.
- Register each future internal page in internalPages. Only registered internal routes show HOME. Keep it completely absent on the homepage and during loading.
- Centre upright warm off-white display lettering on a near-black parallelogram. Clip only the HOME background using `polygon(8% 0, 100% 0, 92% 100%, 0 100%)` so the focus outline and touch target stay intact. Switch the background immediately to brick red on hover, keyboard focus or touch press. Respect reduced motion for the clipping masks.
- HOME returns to the top of #/ and closes the sidebar. Preserve history, the background, music position, playback or mute state and vinyl expansion without replaying the loader.

## Homepage

- The full-viewport desktop hero and compact mobile hero retain the original KSHITIJ MISTRY lettering. KSHITIJ permanently uses #B84A39 as the sole decorative exception to the press-only rule. MISTRY stays #080808.

- Centre the loader’s two stacked KNOK words and one oversized exclamation mark on their right as a single composition. The mark spans both lines and shares their inward mask. Preserve word size, line spacing, shutter and timing.
- Start the looping Lifafa track at 30% volume when loading completes. If autoplay is blocked, retry on the first permitted interaction. Stop retries on playback or manual control and sync vinyl rotation to actual playback.
- MY TOOLKIT follows immediately in natural scroll order. Preserve the continuous fixed background, player and sidebar.
- Keep the responsive mosaic rectangular and asymmetrical, with narrow gaps, sharp black panels and centred logo space above each name. React is largest, followed by prominent Python, Power BI and Figma panels.
- Map each tool to its local SVG filename in public/images/toolkit/. Use centred, contained monochrome masks with currentColor in the reserved areas. Logos inherit the card reveal and text colour immediately without independent animations. Check the asset notices and confirm brand permissions before publication.
- The final list is React, JavaScript, HTML, CSS, Python, MySQL, Microsoft Excel, Power BI, Git, GitHub, Vite, MongoDB, Node.js, n8n and Figma.

### CONTINUOUS ANGULAR SCROLLING

- Preserve the hero and MY TOOLKIT exactly. After the toolkit, keep the original interactive grey canvas mounted beneath the entire composition. Never replace it with a colour fade. Monument.tv remains the permanent motion reference. No emojis.
- Drive one opaque #080808 angular sheet from actual scroll progress within its own sticky region. Enter from the right during 0–21%, hold full coverage through 75% across the manifesto and marquee, then exit left to restore the original interactive grey background. Reverse naturally on upward scroll. Never hijack wheel, touch or keyboard scrolling or use autoplay.
- Use one polygon for the sheet and its synchronized colour mask. Align both text layers exactly. Keep one semantic heading and one real link. The decorative copy must be aria-hidden and pointer-transparent. Keep navigation and vinyl controls accessible throughout.
- Introduce “A LITTLE ABOUT THE MIND BEHIND THE SCREEN.” above NOT JUST / A DEVELOPER. / A CURIOUS / MIND. On grey, use near-black for the first two lines and brick red for the last two. On black use warm off-white throughout. Follow with “Technology is just one part of the story.”
- MORE ABOUT ME opens #/me through normal internal navigation. Preserve history, playback, player state and keyboard focus. Invert its near-black and off-white colours along the surface edge. Hover and press use immediate brick red with off-white text.
- After the manifesto, scroll BUILD — EXPERIMENT — LEARN — REPEAT — horizontally to the left on the same black sheet. Reverse on upward scroll and stop with scrolling. Use warm off-white lettering and separators on black, near-black on grey and brick red for EXPERIMENT throughout. Clip locally, mask both layers together and hide decorative repetitions from assistive technology.
- Leave a compact grey handoff after the black exit. The future selected work preview belongs here before the final CONTACT composition. Never add an empty placeholder. Bring in a brick-red angular surface from the right and retain full coverage for the closing composition until further downward scrolling.
- Set HAVE SOMETHING IN MIND? and DON'T BE A STRANGER. above LET'S MAKE IT HAPPEN. The two-line heading and bold right arrow form one accessible #/contact link. Use a single semantic heading. Mask the near-black heading to warm off-white on red. Keep the arrow near-black by default. Invert the covered heading and arrow on hover or keyboard focus without changing the surface. Separate VADODARA, INDIA and GOOD THINGS START WITH A CONVERSATION. from the link with a thin rule.
- Use the same sheet geometry to keep MUTE and UNMUTE warm off-white over black, including partial coverage. Preserve their original dark colour over grey and red, existing press feedback and player behaviour.
- Adapt type, arrow size and clearance responsively. Use 410svh of travel for the combined black sequence and 215svh for the closing surface including its return, shortened to 320svh and 170svh on narrow screens. Reduced motion presents static, readable compositions and functional links without scroll travel. Monument.tv remains the permanent animation reference. Never use emojis.

### CONTINUOUS ANGULAR LOOPING

- Loop only on the homepage and only forwards. Keep LET'S MAKE IT HAPPEN. and its arrow fully clickable at rest. Continued downward scrolling after the red hold moves the same sheet left and restores the original interactive grey canvas. Keep both typography layers synchronized with the irregular edge.
- Reuse HeroSection for the returning hero at every viewport size. Its visual copies must be aria-hidden, pointer-transparent and free from entrance animations and duplicate IDs. Once the returning viewport matches the original, reset instantly to the top in the scroll frame. Never reverse-loop, reload, replay the loader, restart the original hero, change URL or history, move focus or remount the canvas, player or navigation.
- Preserve music position, volume, playback, vinyl expansion and sidebar state. Keep all existing controls accessible. Preserve native scrolling and dispose of listeners and frames on navigation.
- Keyboard navigation and End keep a conventional CONTACT ending. Reduced motion disables the return transition and automatic reset and provides a visible, keyboard-accessible BACK TO TOP control.

## ME page

- ME closes the sidebar and opens #/me. HOME returns to #/. Keep browser history, the fixed background, sidebar and mounted player across routes. Preserve uninterrupted playback, mute and expanded state. Never replay the loader internally.
- 01 / A LITTLE ABOUT ME opens with HELLO, then I'M KSHITIJ. The name and period stay brick red as an additional permanent exception. Keep the portrait placeholder YOUR PHOTOGRAPH until a local image is supplied. Pair it with the approved introduction below and emphasise the last three lines.

I'm Kshitij, a computer science student, creative technologist and curious mind based in Vadodara, India.

I work at the intersection of technology, design, data and business. I'm interested in more than just building websites — I want to understand how businesses work, what makes them grow and how technology can make things simpler.

From creating digital experiences and exploring marketing strategies to turning raw data into meaningful insights and automating repetitive tasks, I enjoy connecting the dots between ideas and execution.

Always curious.
Always experimenting.
Always a work in progress.

- A thin divider introduces 02 / WHAT I BRING TO THE TABLE and LET'S MAKE THINGS HAPPEN. Stack the four display words with diagonal arrows beside one stable near-black panel. Stack the columns on small screens. Use brick-red section labels, off-white copy and plain uppercase metadata.
- Hover or keyboard focus highlights one word in brick red and reveals its content. Keep the panel readable and selectable while crossing into it. Reset on leaving the composition. Tap to select, switch or tap again to reset. Preserve visible focus and native Enter and Space activation.
- Monument.tv remains mandatory for all motion and interaction work. Use restrained entrance and viewport masks and replace panel content behind a closed mask without queued transitions. Respect reduced motion.

- BUILD. From ideas to digital experiences. Whether it's a website, an e-commerce platform or custom business software, I help turn your requirements into functional digital solutions.
- GROW. Good products deserve attention. I help brands establish their digital presence, connect with the right audiences and explore strategies for growth through social media and digital marketing.
- UNDERSTAND. There's a story behind every number. I turn raw business and e-commerce data into meaningful insights, helping identify sales trends, customer behaviour and opportunities for growth.
- AUTOMATE. Work smarter, not harder. From repetitive business processes to website and WhatsApp chatbots, I build automation solutions designed to save time and simplify everyday operations.

Close with ALWAYS CURIOUS. ALWAYS EXPERIMENTING. and STILL FIGURING THINGS OUT.

## CONTACT page

- CONTACT closes the sidebar and opens #/contact using the same persistent shell and browser history as ME. Keep the fixed background, navigation and music uninterrupted.
- Place 03 / CONTACT and OPEN FOR CONVERSATIONS above the two oversized display lines. HAVE AN IDEA? stays near black. LET'S TALK. is an approved permanent brick-red accent. Keep the supporting paragraph, diagonal SVG arrow, thin divider and conversation microcopy.
- 01 / THE INQUIRY uses a sharp near-black form with warm off-white text, underlined fields and custom native radio and checkbox controls. Use immediate brick-red hover and focus feedback, visible keyboard outlines and a full-width off-white submit button that turns brick red with off-white text.
- Default to project requests with multiple service selections and optional budget and timeline. General inquiries omit these fields from both the interface and submission data. Preserve shared values across switches. Require name, valid email and message, with accessible inline errors and focus on the first invalid field.
- POST JSON to the same-origin /api/contact Vercel Node function in api/contact.js. Run `npm run dev` for Vite and the same handler locally. Restart after changing environment settings. Run `node --test tests/contact.test.js` for mocked delivery tests. A valid submission in the development site sends real mail when configured.
- Keep RESEND_API_KEY, CONTACT_EMAIL and CONTACT_FROM_EMAIL exclusively on the server in root .env.local and Vercel project Environment Variables. Configure each intended environment separately and redeploy after changes. Never use VITE_ prefixes, commit secrets, log inquiry contents or return provider errors. Keep .env.example placeholder-only.
- Send plain text with Resend from CONTACT_FROM_EMAIL to CONTACT_EMAIL only. Use the validated visitor email as Reply-To. Include the timestamp and only applicable fields. No visitor confirmations. The onboarding@resend.dev testing sender can reach only the Resend account email. Verify a sending domain and configure a sender on it before production use.
- Share field limits, email validation and allowed options in shared/inquiry.js. Enforce validation on the server before delivery. Require same-origin browser JSON requests, limit bodies to 24 KiB, reject filled honeypots and throttle to five attempts per IP per minute per warm instance. This is not distributed protection. Evaluate a shared limiter or platform firewall before public launch.
- Keep one request in flight. Announce sending, success and failure accessibly. Show MESSAGE SENT. and clear fields only after provider acceptance, which does not guarantee inbox receipt. Preserve data and allow retry after failure. Preserve all approved CONTACT styling and interactions.
- 02 / THE DIRECT ROUTE uses ruled text rows with immediate brick-red link feedback. Use mailto:mpkshitijmistry000850@gmail.com and a copy control with feedback. Open https://www.linkedin.com/in/kshitij-mistry-2a4741399/ and https://github.com/mpkshitijmistry in secure new tabs.
- Close with GOOD THINGS START WITH A CONVERSATION. and VADODARA, INDIA. Stack paired fields and service options on small screens, wrap the email and keep controls clear of the player and sidebar.
- Monument.tv remains the mandatory reference. Keep hero, viewport and conditional reveals restrained and clipping-based. Respect reduced motion and never mask keyboard focus or interrupt typing.

## FORMAL page

- FORMAL closes the sidebar and opens #/formal through internalPages. Preserve global HOME, history, music, player state, loader behaviour and background. Keep the résumé professional and editorial with generous spacing, sharp black panels, warm off-white copy, small uppercase labels and thin rules. Never use emojis anywhere in Project KM.
- Centre the 04 / FORMAL introduction under its upper-right label. The existing responsive circle (216px maximum) now uses the original full-colour public/images/formal-portrait.webp with object-fit: cover, centred positioning and alt text “Professional portrait of Kshitij Mistry”. Preserve the square aspect ratio during loading. Set KSHITIJ MISTRY. in near-black display lettering above COMPUTER SCIENCE ENGINEERING, SOFTWARE & WEB DEVELOPMENT and VADODARA, INDIA.
- DOWNLOAD CV uses HOME geometry, upright lettering and a monochrome download arrow. Enable only with the original unmodified public/documents/Kshitij_Mistry_Internship_CV.pdf present at build time. Download /documents/Kshitij_Mistry_Internship_CV.pdf as Kshitij_Mistry_CV.pdf using a native anchor. Never fabricate a CV or link. Use instant brick-red hover and focus backgrounds for active actions.
- 01 / PROFESSIONAL PROFILE pairs THE PROFESSIONAL. with the approved third-year GSFC University introduction covering programming, data structures, databases, web development, practical applications and hands-on engineering experience. Retain OPEN TO SOFTWARE & WEB DEVELOPMENT INTERNSHIPS.
- 02 / EDUCATION uses full-width 2024—2028. with only the dash brick red. GSFC University, Bachelor of Engineering (B.E.), Computer Science Engineering, Vadodara, Gujarat, India. Currently pursuing, third year. Never show CGPA, reserve space for it or substitute another statistic.
- 03 / TECHNICAL COMPETENCIES uses numbered ruled rows for Web Development, Programming, Data & Databases, CS Fundamentals and Development Tools. Preserve the supplied lists without logos, ratings or interactions. Keep headings and indexes at 700 and skills at 600 for readability over the moving background.
- 04 / SELECTED PROJECTS uses three informational panels. HireSwipe is a swipe-based Angular, TypeScript and Supabase recruitment platform in development. FitVerse is a wellness tracker in development with AI assistance planned. TaskFlow is a task-management company skills assessment. Never imply employment, commercial work or public deployment. Cards remain informational and non-clickable. As an exception to press-only feedback, fine-pointer hover immediately switches HireSwipe and TaskFlow to warm off-white with near-black text and FitVerse to brick red with warm off-white text. Match dividers to the text at reduced opacity and reset on exit.
- 05 / ACHIEVEMENTS & ACTIVITIES displays 50+ coding problems, 95%+ Python using AI scores, TOP 20% contest placement and 02 hackathons co-organized. Retain active university coding club membership. Only fine hover pointers switch panels 01 and 03 to off-white with black text and 02 and 04 to brick red with off-white text. Reset instantly. No counting or selection.
- 06 / CERTIFICATIONS indexes Cisco Python Essentials 1 & 2, AWS Academy Graduate — Cloud Foundations, Cisco Networking Basics and Coursera Python using AI. VIEW CREDENTIALS is permanently renamed VIEW CERTIFICATES. Keep the rectangular anchor opening https://www.credly.com/users/kshitij-mistry.ef90da21 in a new tab with noopener noreferrer. Both DOWNLOAD CV and VIEW CERTIFICATES must remain functional after Vercel deployment without interrupting playback. Use CONTACT’s email, LinkedIn and GitHub destinations, mailto and secure new tabs. Omit personal phone number and date of birth. Close with ALWAYS LEARNING. ALWAYS EVOLVING. and PROFESSIONAL PROFILE.
- Keep semantic headings, keyboard access, visible focus, readable contrast and fixed-control clearance. Stack rows, projects and contact links on smaller screens. Adapt achievements from four to two to one column. Wrap email safely. Monument.tv remains the permanent reference. Use restrained stationary circular portrait and grouped typography and viewport masks with reduced-motion support.

## WORK Phase 01 - Exhibition opening

- Serve /work and normalize #/work through the shared router. Keep the shared HOME, sidebar, background, loader and vinyl lifecycle. Preserve noindex defaults and exclude WORK from sitemap generation.
- Keep 02 / SELECTED WORK opposite 2025 — 2026. Use the original DisplayText outlines for THINGS in near-black and I BUILD. in brick red. Reveal both lines and supporting copy with staggered clipping only when motion is enabled. Keep stable safe-area spacing and native scrolling.
- Keep 03 / PROJECTS opposite the decorative SCROLL TO EXPLORE cue and monochrome inline SVG arrow. No artificial scroll distance, placeholder sections, links or Explore Project actions.
- Future chapters follow WorkOpening in this order only: 01 HireSwipe, 02 FitVerse, 03 TaskFlow. PROJECT KM remains the portfolio identity. The development architecture is documented below.

## WORK Phase 02 - Development chapter architecture

- The physically approved Phase 01 opening is locked. Run npm run dev and open /work?chapters directly for the isolated Vite preview. Keep preview code, styles and labelled development frames out of production bundles.
- Keep 01 HireSwipe, 02 FitVerse and 03 TaskFlow in order. Never infer status, project facts or destinations. Wait for approval before starting another chapter.
- ProjectChapter accepts a project with number, name, surface, foreground and optional textSurface. Supply only verified category, status, overview, purpose, implementation and technologies. Links require label, HTTPS href and verified set to true. Primary and supporting images require src, intrinsic width and height and meaningful alt, with optional srcSet and sizes. Configure layout.desktopColumns and layout.mobileColumns for the gallery and details.
- Use one native view timeline per chapter, clipping the whole composition together. Preserve natural reverse scrolling, visible focus and the static reduced-motion and unsupported-browser fallbacks. Keep homepage AngularSurface unchanged.
- Retain cream on black for HireSwipe and near-black on grey for TaskFlow. On FitVerse red, reserve cream for large bold type and use cream on black for small text. Keep imagery proportional and uncropped. Recheck contrast, loading, safe areas and device performance with real assets.

## WORK Phase 03 - HireSwipe

- Ordinary /work renders the unchanged opening followed by HireSwipe only. Keep the opening in its own full viewport track without stretching phone typography. Use the shared ProjectChapter view timeline over entry 0% to entry 60% so long chapters reveal within the first viewport. Keep native reverse scrolling and static fallbacks. No WORK loop or production placeholders.
- Keep the six original WebPs in public/images/work/hireswipe. Desktop images are 1440 by 900 and mobile images are 390 by 844. The owner explicitly allows the embedded rocket in the original job creation screenshot only. Keep all portfolio text and controls emoji-free.
- Preserve the two workspaces, feature list, mobile previews, nine technologies and development note. Demonstration data and match scores are illustrative. Never imply verified production flows, sole authorship or a live deployment. Link only to https://github.com/manavcodes656-hue/HireSwipe in a secure new tab. Leave the homepage and later chapters untouched until separately approved.
- Scope instant brick-red hover feedback to .hireswipe. Use the shared mouse gate and delayed informational touch gesture. Keep large headings and tool names red on press, small labels and features white on red, body copy underlined in red and original images outlined without tint. Keep the repository link and currentColor arrow red on white with immediate press and visible keyboard focus. Never add click actions to informational content.

## WORK Phase 04 - FitVerse

- Ordinary /work now continues from HireSwipe into the text-only FitVerse chapter. Keep the shared entry mask over black, instant cream and black feedback and the shared touch guard. End here until TaskFlow is approved.
- FitVerse visuals and source are confidential. Never seek or publish project screenshots, assets, code or private implementation details. Omit mockups, placeholders, technology claims and unverified destinations. Calorie, sleep and step tracking and AI assistance represent intended capabilities only. Preserve the disclosure and in-development status.

## WORK Phase 05 - TaskFlow

- End /work after the third ProjectChapter, TaskFlow, on grey over the FitVerse red backing. Preserve the native entry mask, delegated touch guard, contrast-safe accent feedback, single-user assessment disclosure and 03 / 03 ending. No loop or additional closing composition.
- Preserve the five approved, uncropped WebPs in public/images/work/taskflow with fictional tasks from the local minimal redesign at 1f2d321. The public taskflow repository shows the earlier interface at 615cb28. Keep repository and demo links absent until separately verified and approved. Storage is browser-local.

## WORK Phase 06 - Finite closing

- Preserve TaskFlow’s 03 / 03 ending. Follow it with WorkClosing on near-black over grey, using the shared project-chapter view timeline, static fallbacks and one accessible #/contact link. Keep instant mouse, keyboard and touch feedback on the action and arrow. Keep the document scroll finite with native Home, End and reverse scrolling. Only HOME loops.
- Keep /work noindex and excluded from the sitemap. After explicit launch approval, remove its indexable and sitemap opt-outs together in shared/seo.js, update tests/seo.test.js, configure the confirmed production origin as described above, rebuild and verify the live canonical, robots directives, social metadata and sitemap before submission.

## Homepage Phase 07 - Selected Work

- Keep the sequence HeroSection, TechStack, Manifesto with marquee and black exit, SelectedWork on the restored canvas, ContactClosing with red entrance and forward-only return. Keep SelectedWork in normal flow. The existing AngularSurface measurements include its height. Never add a second canvas, scroll loop or project images to HOME.
- Use the shared work/projects.js order and one real link per row. /work#hireswipe, /work#fitverse and /work#taskflow focus the matching ProjectChapter after mount. Preserve native modified clicks, legacy hash routes, the persistent player and the ordinary /work opening for EXPLORE MY WORK. Chapter fragments share WORK metadata and stay out of the sitemap.
- Keep the one-time clipping reveals, visible keyboard focus and immediate delegated touch feedback. HireSwipe turns brick red, FitVerse turns cream with near-black lettering and TaskFlow turns near-black with a red arrow. Keep the FitVerse preview text-only. Preserve the finite WORK ending.

## Phase 07.1 - Chapter alignment and refresh

- Align the chapter surface to the viewport edge. Its content already clears HOME. Keep native fragment offsets consistent with the router and release initial resize alignment on user input. Verify chapter bounds and actual mask progress with the document focused, including after rotation.
- Restore a matching tab entry after the loader mounts the page. Leave cached documents to native restoration. Reserve the final TaskFlow phone figure widths before lazy images load. Check the rail and canvas separately on physical Safari before declaring edge coverage resolved.
