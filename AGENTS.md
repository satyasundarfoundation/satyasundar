# Satya Sundaram Helping Hands Foundation

## 1. Project Objective

Build a professional, affordable, scalable, SEO-friendly and mobile-first NGO website.

Prioritize simplicity, consistency, maintainability, accessibility and long-term stability.

## 2. Technology Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Redux Toolkit
- React Redux
- Sanity CMS
- YouTube video embeds
- Cloudflare Pages
- GitHub
- ESLint
- npm

Do not introduce a custom backend, database or additional framework without approval.

## 3. Architecture

- Follow the existing feature-based folder structure.
- Keep route files small and focused on page composition.
- Use reusable shared components.
- Keep feature-specific components inside their respective feature folders.
- Centralize configuration, constants and design tokens.
- Separate UI, business logic and data fetching.
- Use Server Components by default.
- Use Client Components only where interactivity is required.
- Avoid unnecessary abstractions and overengineering.
- Use the @/ import alias for internal imports where appropriate.
- Use strict TypeScript typing. Avoid unnecessary any types.

## 4. Design and UX

Use the supplied extracted Figma design references under docs/design-reference/ as the primary visual source of truth.

Preserve:

- Original section order
- Foundation branding
- Olive-green and cream color palette
- Golden-orange calls to action
- Typography hierarchy
- Card styling
- Image proportions
- Spacing and alignment
- Overall visual identity

Homepage section order:

1. Header
2. Hero
3. Focus Areas
4. Our Initiatives
5. About the Foundation
6. Mission and Vision
7. Our Impact
8. Recent Activities
9. Footer

Do not redesign the supplied UX without approval.

Do not invent foundation statistics, contact information or organizational claims. Clearly identify temporary content.

## 5. Mobile-First Responsiveness

- Design mobile-first.
- Support screen widths from 320px upward.
- Validate layouts at 320, 360, 390, 430, 768, 1024 and 1440px.
- Preserve the desktop design while adapting layouts for mobile.
- Prevent horizontal overflow and overlapping elements.
- Provide responsive navigation.
- Maintain readable typography.
- Provide accessible touch targets.
- Support portrait and landscape layouts.
- Use consistent responsive breakpoints.
- Do not claim viewport testing unless actually performed.

## 6. Styling Standards

- Use Tailwind CSS as the primary styling solution.
- Define shared design tokens in globals.css.
- Centralize brand colors, typography and spacing conventions.
- Avoid duplicated styles and unnecessary inline CSS.
- Reuse common button, container, card and section-heading components.
- Maintain consistent border radius, shadows and spacing.
- Avoid additional UI component libraries without approval.

## 7. Redux Toolkit

- Redux Toolkit and React Redux are part of the approved technology stack.
- Use Redux for shared client-side application state.
- Use a store factory compatible with Next.js App Router.
- Create strongly typed Redux hooks.
- Configure a dedicated client-side StoreProvider.
- Organize slices by feature or responsibility.
- Use React local state for isolated component interactions.
- Do not unnecessarily store Sanity CMS content in Redux.
- Do not access Redux directly from Server Components.

## 8. Image Strategy

- Use dummy images during initial development.
- Store local placeholder images under public/images/placeholders/.
- Store branding assets under public/images/branding/.
- Maintain consistent image aspect ratios.
- Provide meaningful alternative text.
- Prevent layout shifts by reserving image dimensions.
- Keep image sources configurable.
- Replace dummy images with original foundation photos later.
- Do not present placeholder photographs as genuine foundation activities.
- Use static-export-compatible image optimization.

## 9. Sanity CMS

Use Sanity CMS for content management.

The foundation administrators should be able to:

- Create and update activities.
- Upload original photographs.
- Manage gallery content.
- Update initiative descriptions.
- Add news and announcements.
- Add YouTube video links.
- Publish content without developer involvement.

Technical requirements:

- Centralize Sanity client configuration.
- Maintain reusable GROQ queries.
- Use strongly typed content models.
- Fetch published content at build time for static deployment.
- Keep private credentials outside client-side bundles.
- Configure automatic website rebuilds after content publication.
- Configure Sanity Studio separately when implementing the CMS.

## 10. YouTube Integration

- Upload videos to YouTube instead of hosting video files directly.
- Store YouTube URLs or video IDs in Sanity.
- Create a reusable responsive YouTube component.
- Maintain a consistent video aspect ratio.
- Prefer privacy-enhanced embeds.
- Avoid autoplay.
- Lazy-load videos or load the player after user interaction.
- Validate video URLs before embedding.

## 11. SEO

- Use Next.js Metadata API.
- Provide unique page titles and descriptions.
- Use semantic HTML.
- Maintain a meaningful heading hierarchy.
- Configure canonical URLs.
- Generate sitemap.xml and robots.txt.
- Configure Open Graph metadata.
- Use appropriate structured data.
- Ensure important content is available in generated HTML.
- Do not depend on client-side fetching for essential SEO content.

## 12. Accessibility

- Follow WCAG 2.2 AA principles.
- Support keyboard navigation.
- Provide visible focus indicators.
- Maintain appropriate color contrast.
- Use semantic buttons and links.
- Provide accessible labels for interactive elements.
- Respect reduced-motion preferences.
- Avoid unnecessary animations.

## 13. Performance

- Minimize client-side JavaScript.
- Prefer Server Components.
- Optimize image sizes.
- Lazy-load below-the-fold media.
- Avoid unnecessary dependencies.
- Prevent cumulative layout shifts.
- Optimize Core Web Vitals.
- Avoid unnecessary network requests.

## 14. Hosting and Deployment

- Use Cloudflare Pages for static website hosting.
- Configure Next.js static export.
- Generate deployable output in the out directory.
- Avoid runtime server features incompatible with static export.
- Use generateStaticParams for dynamic routes where required.
- Use GitHub for source control and deployment integration.
- Configure Sanity publication webhooks to trigger Cloudflare rebuilds.
- Support a custom domain and HTTPS.
- Keep hosting and operational costs minimal.

## 15. Dependency Management

- Use stable, maintained and compatible package versions.
- Avoid deprecated, experimental, alpha, beta and canary packages.
- Pin exact dependency versions.
- Preserve package-lock.json.
- Use npm ci for reproducible installations.
- Use a supported Node.js LTS version.
- Do not automatically upgrade dependencies.
- Do not install additional packages without approval.
- Review security and compatibility issues before upgrading.
- Never blindly execute npm audit fix --force.
- Prefer built-in framework functionality.

## 16. Security

- Never hardcode secrets or credentials.
- Keep environment-specific configuration separate.
- Do not commit .env.local or private tokens.
- Expose only intentionally public environment variables.
- Validate external URLs and user inputs.
- Avoid unsafe HTML rendering.
- Do not expose Sanity write credentials to website visitors.

## 17. Development Workflow

- Implement one file at a time.
- Inspect existing code before making changes.
- Follow established project conventions.
- Modify only the requested file.
- Do not modify unrelated files.
- Request approval if additional files must change.
- Do not create unnecessary files.
- Do not perform unrelated refactoring.
- Preserve existing functionality.
- Provide terminal commands using Bash only.
- Explain important implementation decisions in simple English.

## 18. Validation

Run applicable validation commands:

- npx eslint .
- npx tsc --noEmit
- npm run build
- git diff --check

Verify:

- TypeScript correctness
- Code quality
- Static export compatibility
- Responsive behavior
- Accessibility
- Design consistency
- Existing functionality

Do not claim tests or validations were completed unless actually executed.

Report failures and blockers clearly.

## 19. Codex Execution Rules

Before implementation:

1. Read AGENTS.md.
2. Inspect the relevant existing files.
3. Review the corresponding design reference.
4. Identify the requested file and its responsibility.
5. Identify potential dependencies and compatibility concerns.

After implementation:

1. Review the changes.
2. Run applicable validation checks.
3. Summarize what was implemented.
4. Report the exact file modified.
5. Report validation results and any blockers.
6. Stop and wait for the next instruction.

Never implement the entire website in a single task.

Proceed one file at a time until the website is completed.