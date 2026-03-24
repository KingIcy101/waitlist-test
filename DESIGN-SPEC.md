# Waitlist Signup — Design Spec
*Pixel — 2026-03-23*

## References
- https://linear.app — bg `#08090A`, Inter Variable, near-black premium dark base, btn border-radius 4px, tight/clean aesthetic
- https://vercel.com — Geist font, bg `#FAFAFA`, pill buttons border-radius 100px, `#171717` dark CTA, 16px/500 weight
- https://superhuman.com — accent purple `#714CB6`, btn border-radius 8px, emotional copy approach
- https://luma.com — btn `#333537`, border-radius 16px, padding 12px 18px, 18px/500
- https://notion.com — input `border: 1px solid #DDDDDD`, border-radius 4px, height 62px, focus outline pattern

---

## Color Palette

- **Page Background:** #0A0A0F
- **Card Background:** #111118
- **Card Border:** rgba(255, 255, 255, 0.08)
- **Card Shadow:** 0px 24px 64px rgba(0, 0, 0, 0.40), 0px 4px 16px rgba(0, 0, 0, 0.25)
- **Input Background:** rgba(255, 255, 255, 0.05)
- **Input Border Default:** rgba(255, 255, 255, 0.12)
- **Input Border Focus:** #6C47FF
- **Input Border Error:** #FF4D4F
- **Input Text:** #FFFFFF
- **Input Placeholder:** rgba(255, 255, 255, 0.35)
- **Label Text:** rgba(255, 255, 255, 0.65)
- **Heading:** #FFFFFF
- **Subheading / Body:** rgba(255, 255, 255, 0.60)
- **Accent / CTA:** #6C47FF
- **Accent Hover:** #5B39E0
- **CTA Text:** #FFFFFF
- **Success Background:** rgba(34, 197, 94, 0.08)
- **Success Border:** rgba(34, 197, 94, 0.25)
- **Success Text:** #22C55E
- **Error Text:** #FF4D4F

---

## Typography

- **Font:** Inter — `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- **Heading:** 28px / weight 600 / line-height 1.2 / letter-spacing -0.01em / color #FFFFFF
- **Tagline:** 16px / weight 400 / line-height 1.5 / color rgba(255,255,255,0.60)
- **Label:** 13px / weight 500 / line-height 1 / letter-spacing 0.01em / color rgba(255,255,255,0.65)
- **Input text:** 15px desktop / 16px mobile / weight 400 / color #FFFFFF
- **Input placeholder:** same size as input text / color rgba(255,255,255,0.35)
- **CTA button:** 15px / weight 600 / letter-spacing 0.01em / color #FFFFFF
- **Success message:** 15px / weight 500 / color #22C55E
- **Success subtext:** 14px / weight 400 / color rgba(255,255,255,0.50)
- **Error message:** 13px / weight 400 / color #FF4D4F
- **Minimum font size:** 13px (11px floor exception does NOT apply to form elements)

---

## Layout — Desktop

```
┌──────────────────────────────────────────────────────┐
│  Page: #0A0A0F, 100vh, flex center                  │
│                                                      │
│         ┌──────────────────────────────┐             │
│         │  [Heading — 28px/600]        │  card       │
│         │  [Tagline — 16px/400]        │  440px wide │
│         │                              │             │
│         │  Name                        │             │
│         │  ┌──────────────────────┐    │             │
│         │  │ Jane Smith           │    │  h: 46px    │
│         │  └──────────────────────┘    │             │
│         │                              │  gap: 16px  │
│         │  Work Email                  │             │
│         │  ┌──────────────────────┐    │             │
│         │  │ jane@yourbusiness.com│    │  h: 46px    │
│         │  └──────────────────────┘    │             │
│         │                              │  gap: 24px  │
│         │  ┌──────────────────────┐    │             │
│         │  │  Join the Waitlist → │    │  h: 46px    │
│         │  └──────────────────────┘    │             │
│         └──────────────────────────────┘             │
│                                                      │
└──────────────────────────────────────────────────────┘
```

- Card: max-width 440px, centered in viewport
- Card padding: 40px
- Card border-radius: 16px
- Heading → tagline gap: 8px
- Tagline → form gap: 32px
- Between form fields: 16px
- Last field → CTA: 24px
- Label → input: 6px

---

## Layout — Mobile (390px)

```
┌──────────────────────────────┐
│  bg: #0A0A0F                 │
│                              │
│  mt: 48px                    │
│  ┌────────────────────────┐  │
│  │ [Heading 24px/600]     │  │ card: 16px margin each side
│  │ [Tagline 14px/400]     │  │ padding: 24px
│  │                        │  │ border-radius: 12px
│  │ Name                   │  │
│  │ ┌──────────────────┐   │  │
│  │ │ Jane Smith       │   │  │ h: 48px, font 16px
│  │ └──────────────────┘   │  │
│  │                        │  │
│  │ Work Email             │  │
│  │ ┌──────────────────┐   │  │
│  │ │ jane@...         │   │  │ h: 48px, font 16px
│  │ └──────────────────┘   │  │
│  │                        │  │
│  │ ┌──────────────────┐   │  │
│  │ │ Join the Waitlist│   │  │ h: 48px, full width
│  │ └──────────────────┘   │  │
│  └────────────────────────┘  │
│                              │
└──────────────────────────────┘
```

### Mobile Overrides (max-width: 430px)
- `.waitlist-page` → `align-items: flex-start`
- `.waitlist-card` → `margin: 48px 16px 24px`, `padding: 24px`, `border-radius: 12px`
- `.waitlist-heading` → `font-size: 24px`
- `.waitlist-tagline` → `font-size: 14px`
- `.waitlist-input` → `font-size: 16px`, `height: 48px` (iOS zoom prevention — hard rule)
- `.waitlist-cta` → `height: 48px`, `font-size: 16px`
- All touch targets: min 48px height
- `-webkit-tap-highlight-color: transparent` on inputs and button

---

## Component CSS

### Page
```css
.waitlist-page {
  min-height: 100vh;
  background: #0A0A0F;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
}
```

### Card
```css
.waitlist-card {
  background: #111118;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  box-shadow: 0px 24px 64px rgba(0, 0, 0, 0.40), 0px 4px 16px rgba(0, 0, 0, 0.25);
  padding: 40px;
  width: 100%;
  max-width: 440px;
}
```

### Heading
```css
.waitlist-heading {
  font-family: Inter, sans-serif;
  font-size: 28px;
  font-weight: 600;
  color: #FFFFFF;
  line-height: 1.2;
  letter-spacing: -0.01em;
  margin: 0 0 8px 0;
}
```

### Tagline
```css
.waitlist-tagline {
  font-family: Inter, sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.60);
  line-height: 1.5;
  margin: 0 0 32px 0;
}
```

### Form
```css
.waitlist-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
```

### Field Group
```css
.waitlist-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.waitlist-label {
  font-family: Inter, sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.65);
  letter-spacing: 0.01em;
}
```

### Input — Default
```css
.waitlist-input {
  font-family: Inter, sans-serif;
  font-size: 15px;
  font-weight: 400;
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 0 14px;
  width: 100%;
  height: 46px;
  outline: none;
  transition: border-color 150ms ease-out, box-shadow 150ms ease-out;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

.waitlist-input::placeholder {
  color: rgba(255, 255, 255, 0.35);
}
```

### Input — Focus
```css
.waitlist-input:focus {
  border-color: #6C47FF;
  box-shadow: 0 0 0 3px rgba(108, 71, 255, 0.18);
}
```

### Input — Error
```css
.waitlist-input.error {
  border-color: #FF4D4F;
  box-shadow: 0 0 0 3px rgba(255, 77, 79, 0.15);
}
```

### Error Message
```css
.waitlist-error-msg {
  font-family: Inter, sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #FF4D4F;
  margin-top: 2px;
}
```

### CTA Button — Default
```css
.waitlist-cta {
  font-family: Inter, sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: #FFFFFF;
  letter-spacing: 0.01em;
  background: #6C47FF;
  border: none;
  border-radius: 8px;
  padding: 0 24px;
  height: 46px;
  width: 100%;
  cursor: pointer;
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 150ms ease-out, transform 150ms ease-out, opacity 150ms ease-out;
  -webkit-tap-highlight-color: transparent;
}

.waitlist-cta:hover {
  background: #5B39E0;
  transform: translateY(-1px);
}

.waitlist-cta:active {
  transform: translateY(0px);
}
```

### CTA Button — Loading
```css
.waitlist-cta.loading {
  opacity: 0.7;
  cursor: not-allowed;
  pointer-events: none;
}
/* Button text changes to "Joining..." and shows 20px spinning circle SVG */
```

### Success State (replaces form content)
```css
.waitlist-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.25);
  border-radius: 10px;
  padding: 28px 24px;
  animation: successIn 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes successIn {
  from { opacity: 0; transform: scale(0.95); }
  to   { opacity: 1; transform: scale(1); }
}

.waitlist-success-icon {
  width: 36px;
  height: 36px;
  color: #22C55E;
  margin-bottom: 4px;
}

.waitlist-success-text {
  font-family: Inter, sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: #22C55E;
}

.waitlist-success-sub {
  font-family: Inter, sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.50);
  line-height: 1.5;
}
```

---

## Form States

| State     | Input border                  | Input shadow                          | CTA                    |
|-----------|-------------------------------|---------------------------------------|------------------------|
| Default   | rgba(255,255,255,0.12)        | none                                  | bg #6C47FF             |
| Focus     | #6C47FF                       | 0 0 0 3px rgba(108,71,255,0.18)       | —                      |
| Error     | #FF4D4F                       | 0 0 0 3px rgba(255,77,79,0.15)        | —                      |
| Loading   | —                             | —                                     | opacity 0.7, disabled  |
| Success   | form replaced by success block|                                       |                        |

---

## Content Copy

**Heading:** You Missed a Call. They Called a Competitor.

**Tagline:** Get early access to the AI voice receptionist that answers every call, 24/7 — before your competition does.

**Name label:** Your Name
**Name placeholder:** Jane Smith

**Email label:** Work Email
**Email placeholder:** jane@yourbusiness.com

**CTA text:** Join the Waitlist

**Loading text:** Joining...

**Success heading:** You're on the list.
**Success subtext:** We'll reach out when your spot opens. Check your inbox for a confirmation.

**Error — empty field:** This field is required.
**Error — invalid email:** Enter a valid email address.

---

## Animations

- **Card load:** `opacity 0→1` + `translateY(20px→0)` — 500ms `cubic-bezier(0.16, 1, 0.3, 1)`, delay 0ms
- **Input focus ring:** `border-color` + `box-shadow` — 150ms `ease-out`
- **Input error:** `border-color` 150ms `ease-out` + shake: `translateX(-4px→4px→0)` 200ms total
- **CTA hover:** `background` + `translateY(-1px)` — 150ms `ease-out`
- **CTA active:** `translateY(0)` — 80ms `ease-out`
- **Loading spinner:** `rotate(360deg)` — 600ms `linear` infinite
- **Success:** `opacity 0→1` + `scale(0.95→1)` — 300ms `cubic-bezier(0.16, 1, 0.3, 1)`

---

## Responsive Breakpoints

### 390px (mobile — full spec above)
### 768px — card stays 440px max-width, centered, no changes
### 1280px — card 440px max-width, centered vertically + horizontally

---

## REJECTION CRITERIA

1. Page background not exactly `#0A0A0F` → reject
2. Input font-size on mobile below `16px` → reject (causes iOS keyboard zoom)
3. Input focus has no visible ring (`box-shadow: 0 0 0 3px rgba(108,71,255,0.18)`) → reject
4. Horizontal scroll at 390px viewport width → reject
5. Success state does not animate in after form submit → reject
