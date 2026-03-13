-In every interaction and commit messages, be extremely concise and Sacrifice grammar for the sake of concision.

-at the end of each plan, give me a list of unresolved question to answer, if any. Make the questions extremely concise. Sacrifice grammar for the sake of concision.

# Kingscab Project Rules & Standards

## 1. Tech Stack & UI Consistency

- **Framework:** Next.js 14+ (App Router).
- **Styling:** Tailwind CSS only. No external CSS files.
- **Components:** Use a "Shadcn-like" architecture. Prioritize reusability, accessibility, and clean borders.
- **Icons:** Use `lucide-react` exclusively.
- **Animations:** Use `framer-motion` for page transitions and modal entries to maintain a "Premium" feel.

## 2. Business Logic & Currency

- **Currency:** All financial values must be formatted in Nigerian Naira (₦).
- **Formatting Rule:** Use `new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })` for all price displays.
- **Pricing:** Never hardcode prices directly in components. Always reference a `baseRate` or `rateConfig` object that can be updated via the Admin Dashboard logic.

## 3. Component Architecture

- **Registration Gate:** Every "Booking" action must be intercepted by an authentication/registration check. If `isLoggedIn` is false, trigger the `AuthModal`.
- **Responsive Design:** - **Customer/Driver Views:** Must be "Mobile First" (optimized for smartphones).
  - **Admin Dashboard:** Must be "Desktop First" (optimized for large screens and data tables).
- **State Management:** Use React `useState` and `useEffect` for the demo. For global rates, simulate a `RateContext` to show how price changes affect the whole app.

## 4. Coding Standards

- **TypeScript:** Strict typing is mandatory. No `any`. Use interfaces for `User`, `Car`, `Booking`, and `RateConfig`.
- **File Structure:** - Components in `@/components/*`
  - Logic/Hooks in `@/hooks/*`
  - Mock data in `@/lib/mock-data.ts`
- **Clean Code:** Use descriptive variable names (e.g., `estimatedArrivalInMinutes` instead of `eta`).

## 5. Tone & Aesthetic

- **Visuals:** Dark Slate (#0f172a) for primary backgrounds, Amber/Gold (#f59e0b) for primary actions and highlights.
- **Copywriting:** Use professional, executive tone. Avoid slang. (e.g., "Confirm Ride" instead of "Let's Go").
