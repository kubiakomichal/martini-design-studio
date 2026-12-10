# QA checklist — Martini Design Studio v1.0.0-rc.1

Test on: Chrome, Safari (macOS + iPhone), Firefox, and one Android phone.
Widths: 1440 desktop · 1024 laptop/tablet · 768 tablet · 390 phone.
The purple **QA · v…** badge (bottom-left) confirms you are on the QA build.

**Known and expected on QA:** text in [square brackets] (phone, email, Instagram, designer name,
project location/area/year, three "[Project name]" example projects, portrait slot), and the contact
form answering "not sent" unless a test endpoint is configured.

## Navigation
- [ ] Logo returns to the homepage from every page
- [ ] Hamburger opens the menu with a smooth animation; ✕ and Esc close it
- [ ] Desktop: hovering menu items changes the photo on the left
- [ ] Menu links + 4 portfolio sub-links all work; menu closes after navigating
- [ ] Keyboard: Tab stays inside the open menu; focus returns to the hamburger on close
- [ ] Footer links all work

## Homepage
- [ ] Four featured projects show with number, name and category; each opens its project page
- [ ] "Explore the portfolio", category links, "About me", "See the design process" work
- [ ] Images fade/reveal in on scroll; hover zoom on desktop
- [ ] Mobile: large first photo, staggered images, five steps as a list

## Portfolio
- [ ] /portfolio shows all projects with counts in the filter bar
- [ ] Residential / Commercial / Individual Rooms filters show the right projects and counts
- [ ] Category pages: breadcrumb, alternating layout, "Other categories" at the bottom
- [ ] Project page: title, specs, large photo, text, captioned images, materials, plan (House by the Field)
- [ ] "← All projects", "Previous" and "Next project" navigate correctly and wrap around

## About · Process · Services
- [ ] About: portrait slot, intro, three beliefs, slate "My approach" band, studio colours
- [ ] Process: stage 01 open on load; opening another closes the previous; animation is smooth
- [ ] Process works with keyboard (Tab + Enter/Space)
- [ ] Services: two packages, comparison table (scrolls sideways on small phones if needed)
- [ ] "Choose Full Interior Design" / "Choose Essential Design" / "Not sure yet" open Contact with that package selected

## Contact form
- [ ] Submit empty → three error messages, focus jumps to Name
- [ ] Invalid email (e.g. anna@gmail) → "looks incomplete" error, clears once fixed
- [ ] Attach PDF/JPG/PNG (drag & drop and browse); remove a file with ✕
- [ ] .exe / .zip or a file over 10 MB is rejected with a message
- [ ] Without an endpoint: "Your message has not been sent" + direct contact details; answers stay in the form
- [ ] With a test endpoint: "Sending…" then "Thank you — your message is on its way"; "Send another message" resets
- [ ] Note "I usually respond within 24 hours" is visible

## Quality
- [ ] No horizontal scrolling at any width
- [ ] No broken images; no errors in the browser console
- [ ] Reduced motion (macOS: Accessibility → Display → Reduce motion) turns animations off
- [ ] Unknown address (e.g. /abc) shows the custom 404 page
- [ ] Page titles and link previews (paste a link into WhatsApp/Slack) look right
- [ ] /robots.txt says `Disallow: /` and pages carry `noindex` (QA must not appear in Google)
- [ ] /version.json shows the build version and time
