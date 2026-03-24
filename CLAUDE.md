# CLAUDE.md — Waitlist Test

## Stack
- Next.js 14 App Router
- Tailwind CSS
- TypeScript
- Inter font via next/font/google
- No other dependencies

## Design Tokens (exact values — do not deviate)
- Page bg: #0A0A0F
- Card bg: #111118
- Card border: rgba(255, 255, 255, 0.08)
- Accent: #6C47FF
- Accent hover: #5B39E0
- Input border default: rgba(255, 255, 255, 0.12)
- Input border focus: #6C47FF
- Input border error: #FF4D4F
- Success bg: rgba(34, 197, 94, 0.08)
- Success border: rgba(34, 197, 94, 0.25)
- Success text: #22C55E
- Error text: #FF4D4F
- Text primary: #FFFFFF
- Text secondary: rgba(255, 255, 255, 0.60)
- Label: rgba(255, 255, 255, 0.65)
- Placeholder: rgba(255, 255, 255, 0.35)

## Sizing
- Card max-width: 440px, padding 40px, border-radius 16px
- Input height: 46px desktop / 48px mobile
- CTA height: 46px desktop / 48px mobile
- Input font: 15px desktop / 16px mobile (iOS zoom rule — hard requirement)
- Input border-radius: 8px, CTA border-radius: 8px

## Mobile (max-width: 430px)
- Card: margin 48px 16px 24px, padding 24px, border-radius 12px
- Heading: 24px, tagline: 14px
- All inputs + CTA: height 48px, font-size 16px

## Form States: default, focus, error, loading, success
- Success REPLACES form content (not hidden behind it)
- Success animates in: scale(0.95→1) + opacity(0→1), 300ms cubic-bezier(0.16, 1, 0.3, 1)

## Deploy
npx vercel --prod --yes --token $VERCEL_TOKEN

## Rejection Criteria
1. Page bg not #0A0A0F → reject
2. Input font-size mobile < 16px → reject
3. No focus ring on input → reject
4. Horizontal scroll at 390px → reject
5. Success state missing or doesn't animate → reject
