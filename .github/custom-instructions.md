# Eleventy and Tailwind setup

#fetch https://www.humankode.com/eleventy/how-to-set-up-tailwind-4-with-eleventy-3/

define an `eleventy.before` hook, which executes before Eleventy generates the HTML files. Within this hook, we run a processor pipeline that compiles Tailwind CSS and then minifies it.

# Design System: Greensboro Reader-Friendly Local Site (Tailwind Utilities)

This design system uses Tailwind CSS’s default utility classes—no configuration extensions—ensuring consistency, accessibility, and a local Greensboro vibe.

---

## Core Principles

- **Readability**: Leverage text sizes, leading, and color utilities for clear hierarchy.
- **Accessibility**: Use Tailwind’s focus and screen-reader utilities.
- **Local Identity**: Harness built-in color palette approximations for primary/secondary tones.
- **Simplicity**: Compose layouts with flex, grid, and spacing utilities; minimize custom CSS.

---

## Color Usage (Default Palette)

- **Primary (\~#005C4B)**: `bg-green-900`, `text-green-900`
- **Secondary (\~#F2C94C)**: `bg-yellow-400`, `text-yellow-400`
- **Accent (\~#E94F37)**: `bg-red-600`, `text-red-600`
- **Neutral 900**: `text-gray-900`
- **Neutral 700**: `text-gray-700`
- **Neutral 100**: `bg-gray-100`
- **White**: `bg-white`, `text-white`

_Use opacity utilities (e.g. \***\*\`\`\*\***) for overlays._

---

## Typography

| Element | Utility Classes                                  |
| ------- | ------------------------------------------------ |
| H1      | `text-4xl md:text-5xl font-serif leading-tight`  |
| H2      | `text-3xl md:text-4xl font-serif leading-snug`   |
| H3      | `text-2xl md:text-3xl font-serif leading-snug`   |
| Body    | `text-base md:text-lg font-sans leading-relaxed` |
| Caption | `text-sm md:text-base font-sans leading-normal`  |

_Default fonts: \***\*\`\`\*\*** (Open Sans fallback)._

---

## Layout & Spacing

- **Container**: `<div class="container mx-auto px-4">`
- **Grid**: `grid grid-cols-1 md:grid-cols-12 gap-4`
- **Max Width**: `<div class="max-w-screen-md mx-auto">` for content
- **Spacing Units**: `space-x-1` (4px), `space-x-2` (8px), `space-x-4` (16px), `space-x-6` (24px), `space-x-8` (32px)

---

## Iconography

- Use `h-6 w-6` or `h-8 w-8` with `inline-block`
- Apply `aria-hidden="true"` and visually hidden labels via `sr-only`.

---

## Imagery

- Responsiveness: `w-full h-auto object-cover`
- Aspect Ratio: `aspect-w-16 aspect-h-9` (via plugin—but falls back to static layouts if not available).
- Overlay: `<div class="absolute inset-0 bg-black/50"></div>` under text.

---

## Components

### Button

- **Primary**: `<button class="bg-green-900 hover:bg-green-800 text-white font-medium rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-700">`
- **Secondary**: `<button class="bg-gray-100 hover:bg-gray-200 text-green-900 font-medium rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300">`
- **Disabled**: `<button class="bg-gray-200 text-gray-400 cursor-not-allowed rounded-md px-4 py-2">`

### Navigation Bar

```html
<nav class="sticky top-0 bg-white shadow-md">
  <div class="container mx-auto flex items-center justify-between px-4 py-3">
    <div class="flex items-center">
      <img src="/logo.svg" alt="Logo" class="h-8 w-auto" />
      <span class="ml-3 text-xl font-serif text-gray-900"
        >Greensboro Gazette</span
      >
    </div>
    <div>
      <input
        type="text"
        placeholder="Search..."
        class="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-900"
      />
    </div>
  </div>
</nav>
```

### Card (News/Event)

```html
<div class="bg-white rounded-lg shadow-sm overflow-hidden">
  <img src="/image.jpg" alt="" class="w-full h-48 object-cover" />
  <div class="p-4">
    <h3 class="text-xl font-serif leading-snug text-gray-900">Title</h3>
    <p class="mt-2 text-gray-700 text-base leading-relaxed">
      Summary goes here.
    </p>
    <a href="#" class="mt-3 inline-block text-green-900 hover:underline"
      >Read more →</a
    >
  </div>
</div>
```

### List & Pagination

- **List**: `<ul class="divide-y divide-gray-200"> <li class="py-4">…</li> </ul>`
- **Pagination**: `<div class="flex space-x-2">`
  `<button class="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200">Prev</button>`
  `<button class="px-3 py-1 rounded-full bg-green-900 text-white">1</button>`
  `…`
  `<button class="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200">Next</button>`
  `</div>`

### Badge

- **Usage**: Highlight categories, statuses, or tags alongside content.
- **Base Classes**: `inline-block px-2 py-0.5 text-xs font-medium rounded-full`
- **Variants**:

  - **Primary** (e.g., status): `bg-green-900 text-white`
  - **Secondary** (e.g., category): `bg-yellow-400 text-gray-900`
  - **Accent** (e.g., special): `bg-red-600 text-white`

**Examples**:

```html
<span
  class="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-green-900 text-white"
  >Open Now</span
>
<span
  class="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-yellow-400 text-gray-900"
  >Massage</span
>
<span
  class="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-red-600 text-white"
  >Special Offer</span
>
```

### Form Elements

```html
<label class="block text-sm font-medium text-gray-700">Name</label>
<input
  type="text"
  class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-900"
/>
```

- Use `<fieldset>` and `<legend class="sr-only">` for grouped controls.

---

## Accessibility Helpers

- **Skip Link**: `<a href="#main" class="sr-only focus:not-sr-only">Skip to content</a>`
- **Focus Rings**: Use `focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-900`
- **Screen Reader Text**: `sr-only` for visually hidden labels.

---

## Page Patterns

- **Article**:
  `<header class="prose prose-lg mx-auto">` Title + Meta
  `<img…>`
  `<main id="main" class="prose prose-lg mx-auto mt-6">` Body
  `<section class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">` Related cards

- **Events**:
  ` <div class="flex flex-wrap gap-4">` Filter controls
  ` <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">` Cards
  Pagination below.

- **Search**:
  `<div class="container mx-auto px-4 py-6">` Search bar + results list.

---

This setup uses only Tailwind’s built-in classes—no config overrides—while maintaining readability, accessibility, and a Greensboro feel.
