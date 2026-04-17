```markdown
# Design System Specification: The Botanical Atelier

## 1. Overview & Creative North Star
**Creative North Star: "The Curated Sanctuary"**

This design system rejects the "nursery-as-a-commodity" template. Instead, it positions the brand as a high-end architectural partner. The visual language is inspired by editorial luxury—think premium architectural digests and wellness retreats. 

To break the "standard" digital look, we utilize **Intentional Asymmetry**. Rather than perfectly centered grids, we use weighted whitespace and overlapping elements (e.g., an image overlapping a text container) to create a sense of organic growth. The UI should breathe; every element must feel like it was placed by a curator, not a machine.

---

## 2. Colors & Surface Philosophy
The palette moves away from vibrant "neon" greens toward desaturated, sophisticated forest and earth tones.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries are defined through background color shifts or tonal transitions.
*   *Implementation:* Use `surface-container-low` for a section background to distinguish it from the `surface` base.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine paper. 
*   **Base:** `surface` (#faf9f8)
*   **Sectioning:** `surface-container-low` (#f4f3f2) for secondary content.
*   **Elevated Components:** `surface-container-lowest` (#ffffff) for primary cards to create a subtle "pop" against the beige-white base.
*   **Interactive Layers:** `surface-bright` for active hover states.

### The "Glass & Gradient" Rule
To evoke the feel of a high-end greenhouse, use **Glassmorphism** for floating navigation or overlays:
*   Apply `surface` at 70% opacity with a `24px` backdrop-blur.
*   **Signature Texture:** For Hero CTAs, use a subtle radial gradient from `primary` (#061b0e) to `primary-container` (#1b3022) to prevent the dark greens from looking "flat."

---

## 3. Typography
The typography is a dialogue between heritage (Serif) and modern efficiency (Sans-serif).

*   **Display & Headlines (Noto Serif):** Used for storytelling and brand authority. High contrast between `display-lg` and `body-lg` creates an editorial hierarchy.
*   **Body & Labels (Manrope):** A modern, geometric sans-serif that ensures B2B technical specifications remain legible and professional.

| Token | Font | Size | Intent |
| :--- | :--- | :--- | :--- |
| `display-lg` | Noto Serif | 3.5rem | Hero statements; high-impact "wow" moments. |
| `headline-md` | Noto Serif | 1.75rem | Section headers; services and collections. |
| `title-md` | Manrope | 1.125rem | Product titles and B2B contact headers. |
| `body-lg` | Manrope | 1rem | Primary descriptive text; high readability. |
| `label-md` | Manrope | 0.75rem | Meta-data, plant origins, or technical specs. |

---

## 4. Elevation & Depth
We eschew the "material" shadow look for **Tonal Layering**.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a natural "lift" without a single drop shadow.
*   **Ambient Shadows:** Use only when an element is "floating" (e.g., a Modal or a FAB). 
    *   *Spec:* `0px 12px 32px rgba(26, 28, 28, 0.06)`. Note the use of the `on-surface` color tinted at 6% to mimic natural light.
*   **The "Ghost Border":** If a border is required for accessibility, use `outline-variant` (#c3c8c1) at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components

### Buttons
*   **Primary:** Background `primary` (#061b0e), Text `on-primary` (#ffffff). Shape: `md` (0.75rem).
*   **Secondary:** Background `secondary-container` (#d5e8d2), Text `on-secondary-container`. No border.
*   **Tertiary (Editorial):** Text `primary`, 2px underline using `primary-fixed-dim`. No background.

### Cards & Lists
*   **Rule:** Forbid divider lines. 
*   **Interaction:** Use `xl` (1.5rem) roundedness for large containers and `md` (0.75rem) for internal elements.
*   **Structure:** Use vertical whitespace (32px - 64px) to separate list items. A change in background tint from `surface` to `surface-container-low` is the only permissible "divider."

### Input Fields
*   **Style:** Minimalist. No "box" background. Only a bottom border using `outline-variant` at 40% opacity. 
*   **Focus State:** Bottom border transitions to `primary` (#061b0e) with a subtle 4px glow.

### Signature Component: The "Botanical Overlay"
A specialized image component where a high-resolution plant photo (with background removed) slightly overlaps the text container below it. This breaks the grid and emphasizes the "Nature-Rich" direction.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use ample whitespace. If a section feels crowded, double the padding.
*   **Do** use high-quality imagery of plants in modern, minimalist interiors (concrete, wood, glass).
*   **Do** use asymmetrical layouts where the image and text are not perfectly aligned.
*   **Do** use `tertiary` (#1f1509) for subtle "earthy" accents in labels or small icons.

### Don't:
*   **Don't** use pure black (#000000). Use `primary` or `on-surface` for text.
*   **Don't** use 1px solid lines to separate content blocks.
*   **Don't** use standard "vibrant" green (#00FF00). It breaks the luxury wellness aesthetic.
*   **Don't** use sharp 0px corners. This design system relies on the "Soft Roundedness" scale to feel organic.
*   **Don't** use traditional "Drop Shadows" with high opacity. They look "cheap" in a premium B2B context.```