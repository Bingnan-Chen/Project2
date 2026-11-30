# KJHDC Activity Hub
Bingnan Chen · CCT360 Project 2

## Theme
Option A extends my Project 1 theme, K-pop Jazz Hip-hop Dance Club (KJHDC)
at the University of Toronto Mississauga. The layout is rebuilt with Bootstrap 6.
The listings are an activity guide, not confirmed event dates or a booking service.

## Pages and features
- index.html: Bootstrap drawer navigation, three-slide carousel, eight cards
  generated from js/data.js, category filters, case-insensitive live search,
  result count, no-results message, item dialogs and Save buttons.
- detail.html: joining guide, Read more / Show less, FAQ accordion,
  Bootstrap 8/4 columns and a custom CSS Grid information block.
- contact.html: six labelled controls, live message character counter,
  required/email/length validation, first-error focus and safe confirmation.
- All pages: shared navigation and footer, active-page links, dark mode.
- Custom Flexbox: .site-footer. Custom Grid: .quick-facts.
- Tokens: brand #592883, paper #f6f3fa, surface #ffffff, ink #1f2430,
  line #d7cee1; spacing 8/16/24px; radius 12px. Typography: Inter with Arial/sans-serif fallbacks.

Saved items last only while the hub remains open. Navigation/reloading resets them.
No localStorage, fetch, backend, registration or payment is used. The form does
not send or store messages; its confirmation reports validation only.

## Image credits
Photos and club logo were supplied by Bingnan Chen (KJHDC club photos).
Some were first used in Project 1; additional photos were supplied for Project 2.
Descriptions correspond to the photographs.
The same club images may illustrate more than one activity; they are not
presented as documentation of a newly scheduled event.
Bootstrap files are the instructor-supplied v6.0.0-alpha.1 distribution.

## Figma
https://www.figma.com/design/aj2amXSkvhoW1iaRiZSkn5
Desktop 1440px, mobile 390px, filtered/saved state and style guide exports
are in design/. The blueprint is a plan for layout and states, not a second website.

## AI tools statement
I used ChatGPT to help with drafting and ideas, reviewing code, preparing
Figma design plans, and checking the project requirements. ChatGPT also
assisted with debugging and website deployment. The structure and techniques
follow the supplied course examples. The club material and some photographs come
from my earlier project; additional club photos were supplied for Project 2. I am responsible for reviewing this work and
understanding and explaining the submitted code.
Claude was used to review the project and suggest CSS corrections.

## Run locally
Open the folder in VS Code and launch index.html with Live Server.
Bootstrap's module script requires an HTTP server rather than a file:// URL.
