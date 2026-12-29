# davidn.dev

My portfolio site, built with React, TypeScript, Tailwind CSS and Vite, and deployed on Netlify.

## Development

```sh
npm install
npm run dev      # start the dev server
npm run lint     # run ESLint
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Updating content

All text lives in `src/data`, so most updates never touch a component.

| To change | Edit |
| --- | --- |
| Name, links, about text, degree | `src/data/profile.ts` |
| Coursework | `src/data/courses.ts` |
| Jobs and internships | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Skills and certifications | `src/data/skills.ts` |
| Technology icons | `src/data/techIcons.ts` |
| Resume PDF | Replace `public/David_Nguyen_Resume.pdf`, keeping the filename |

On the experience timeline, a glowing bubble marks any role in progress, worked out from its dates.

## Structure

```
public/          files served as they are: resume, favicon, link preview image
src/
  assets/        images processed by Vite
  components/    page sections and the pieces they use
  data/          site content
  hooks/         theme, active section and scroll state
  lib/           date and view transition helpers
  index.css      color tokens, base styles and animations
```

Colors for both themes are the CSS variables at the top of `src/index.css`. All motion is turned off for visitors who prefer reduced motion.
