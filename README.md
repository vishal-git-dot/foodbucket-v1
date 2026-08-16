# 🍅 FoodBucket

A shared, mobile-first food bucket list for a small group of friends (up to 5).
Add dishes you want to try, where to get them, and track them as **To Eat**,
**Eaten**, or **Favorite** — with photos fetched automatically, real-time sync,
and an admin approval flow so only your group can get in.

Built with React + Vite, Tailwind CSS, Framer Motion, and Firebase
(Authentication + **Realtime Database**).

---

## Features

- **Google sign-in** via Firebase Authentication, gated by an **admin
  approval flow** — new sign-ins land in a "pending" state until an admin
  approves them.
- **Self-bootstrapping admin** — the very first person to ever sign in is
  automatically made an admin. No Cloud Functions, no manual console step.
- **Realtime data** — everyone's changes sync live via a single Firebase
  Realtime Database listener, so the app updates instantly for the whole
  group and stays cheap on Firebase's free tier.
- **Automatic food photos** — searches [TheMealDB](https://www.themealdb.com/api.php)
  (free, no key) first, and falls back to [Pixabay](https://pixabay.com/api/docs/)
  (free tier) when there's no match.
- **Search, filters, and stats** — search by name/location, filter by
  category or status, and a stats page with totals, a "most wanted" shelf,
  a category breakdown, and a top-contributors leaderboard.
- **Admin Panel** — approve/decline join requests, promote/demote members,
  remove members, and edit or delete *any* food item.
- **Mobile-first UI** — bottom nav with a floating add button, hero image
  transitions when opening a food's detail, pull-to-refresh, and a signature
  "food passport" stamp animation for status changes.
- **PWA** — installable, with images cached for fast/cheap repeat visits on
  slow connections (the app shell loads instantly offline; see the note on
  offline behavior below for what does and doesn't work without a connection).

---

## Tech stack

| Layer      | Choice                                             |
|------------|-----------------------------------------------------|
| Build tool | Vite                                                |
| UI         | React 18, Tailwind CSS, Framer Motion, lucide-react |
| Routing    | React Router                                        |
| Backend    | Firebase Authentication + Realtime Database         |
| Images     | TheMealDB API → Pixabay API (fallback)              |
| Hosting    | Firebase Hosting (or any static host)               |

No custom backend server is required — everything talks to Firebase and the
two free image APIs directly from the browser, which keeps this free to run
on Firebase's Spark (free) plan for a group this size.

---

## 1. Create your Firebase project

1. Go to the [Firebase Console](https://console.firebase.google.com/) and
   create a new project (Google Analytics is optional, you can skip it).
2. **Add a Web app** (the `</>` icon on the project overview page) and copy
   the `firebaseConfig` values it shows you — you'll need them in step 4.
3. **Enable Authentication**: Build → Authentication → Get started → enable
   the **Google** sign-in provider.
4. **Create a Realtime Database**: Build → Realtime Database → Create
   database → pick a region close to your group → start in **locked mode**
   (the rules in this repo handle access control — you'll deploy them in
   step 5). Once created, copy the **database URL** shown at the top of the
   page (looks like `https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com` or
   `https://YOUR_PROJECT_ID-default-rtdb.REGION.firebasedatabase.app`) —
   you'll need it in step 3.

---

## 2. Get a Pixabay API key (optional but recommended)

TheMealDB covers most recognizable dishes for free with no key. For
anything it doesn't have (a specific restaurant's signature dish, regional
street food, drinks, etc.), FoodBucket falls back to Pixabay.

1. Create a free account at [pixabay.com](https://pixabay.com/).
2. Get your API key from <https://pixabay.com/api/docs/> (it's your account's
   key, shown at the top of that page once logged in).

If you skip this, TheMealDB-only matches will still get photos; everything
else will just show a nice category icon instead of a photo.

---

## 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in the placeholders with the values from steps 1 and 2:

```bash
VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_FIREBASE_APP_ID
VITE_FIREBASE_DATABASE_URL=https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com

VITE_PIXABAY_API_KEY=YOUR_PIXABAY_API_KEY
```

`.env` is already git-ignored — never commit your real keys.

> **Note on key exposure:** these are all client-side keys embedded in the
> built JS bundle (this is normal and expected for Firebase web apps and for
> Pixabay's free client-side usage — Firebase security is enforced by the
> rules in `database.rules.json`, not by hiding the config). If you ever
> suspect a key leaked somewhere you didn't intend, you can regenerate the
> Pixabay key from your account, or restrict the Firebase API key to your
> domain under Google Cloud Console → APIs & Services → Credentials.

---

## 4. Install and run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the printed local URL, sign in with Google — **you'll automatically
become the first admin.** Open the app again in an incognito window (or have
a friend sign in) to see the "pending approval" flow, then approve them from
**Admin Panel → Requests**.

---

## 5. Deploy your security rules

The app enforces access control with Realtime Database rules (in
`database.rules.json`) — regular users can only edit their own food entries,
admins can manage everyone. **Deploy these before inviting friends**, since
a database left in "locked mode" denies everything, and an unlocked/test-mode
database allows anyone to read or write.

```bash
npm install -g firebase-tools   # if you don't have it yet
firebase login
firebase use --add               # pick the project you created in step 1
firebase deploy --only database
```

---

## 6. Deploy the app

Any static host works (Vercel, Netlify, GitHub Pages, etc.) since this is a
plain Vite build. To use **Firebase Hosting** (already configured in
`firebase.json`):

```bash
npm run build
firebase deploy --only hosting
```

Remember to add your deployed domain to Firebase Authentication → Settings →
**Authorized domains**, or Google sign-in will be blocked there.

---

## How the admin approval flow works

- `users/{uid}` nodes track each person's `role`: `pending`, `user`,
  `admin`, or `rejected`.
- When someone signs in for the first time, the app checks a singleton
  `system/meta` node. If it doesn't exist yet, this is the **first person
  ever** — they're created as `admin` and `system/meta` is stamped.
  Everyone after that starts as `pending`.
- Admins approve/decline people from **Admin Panel → Requests**, and can
  promote/demote or remove members from **Admin Panel → Members**.
- All of this is enforced server-side in `database.rules.json`, not just in
  the UI — a `pending` user's reads/writes are rejected even if they poke at
  the app directly.
- Realtime Database transactions only lock a single path at a time (unlike
  Firestore, which can transact across several documents atomically), so
  claiming the "first admin" slot and writing that person's profile happen
  as two sequential steps rather than one atomic unit. For a private
  friend-group app the risk this leaves on the table is negligible — see the
  comment above `ensureUserProfile` in `src/firebase/users.js` for the
  detail — but if you ever do get stuck with no admin (e.g. everyone
  accidentally demotes themselves, or that tiny window gets hit), fix it by
  hand in the Firebase Console: Realtime Database → `users` → your node →
  set `role` to `admin`.

---

## Why one realtime listener instead of paginated queries?

For a private group capped at 5 people, the whole bucket list realistically
stays small (dozens to a few hundred items) for a very long time. Instead of
re-querying on every search keystroke or filter change, the app opens
**one** live listener (capped at 1000 items as a safety limit) and derives
search, category/status filtering, stats, and "load more" pagination
entirely from that in-memory array:

- It's cheaper — filtering/searching costs zero additional reads.
- It's instant — search-as-you-type has no network round trip.
- It's truly collaborative — a friend adding a food appears for everyone
  live, with no manual refresh.

"Load more" in the UI reveals more already-fetched items from memory (real
pagination, just client-side), and images lazy-load (`loading="lazy"`) as
cards scroll into view. Pull-to-refresh still does one genuine fetch, for
the familiar reassurance of the gesture — though since the listener is
already always current while connected, it's mostly a friendly confirmation
rather than something that changes what's on screen.

If your group ever grows well beyond "a few friends," swap `subscribeFoods`
in `src/firebase/foods.js` for cursor-based (`endBefore`/`limitToLast`)
pagination — the rest of the app (filtering, the grid, the pull-to-refresh
hook) doesn't need to change.

### A note on offline behavior

Firebase Realtime Database's web SDK does **not** persist a disk-backed
offline cache between browser sessions the way Firestore does. In practice
that means:

- **While the app is open**, it behaves like any realtime app — reads are
  served from the SDK's in-memory sync cache, and writes made while
  briefly offline are queued and sent once you reconnect.
- **On a fresh page load with no connection**, there's no local data to show
  yet, since nothing was cached to disk from your last visit.
- The **app shell itself** (HTML/CSS/JS) still loads instantly offline once
  installed as a PWA, since that's cached by the service worker — it's only
  the live food data that needs a connection on first load.

If offline-first data (working fully from a cold start with no signal) ever
becomes important, Firestore's `persistentLocalCache` is the Firebase option
built for that — this app used it in an earlier version, and switching back
is a matter of swapping `src/firebase/config.js`, `users.js`, and `foods.js`
(everything else, including all UI components, stays the same).

---

## Project structure

```
src/
  firebase/        Firebase init, users (auth/roles), foods (CRUD + realtime)
  services/         TheMealDB + Pixabay image lookup
  contexts/         AuthContext (Google sign-in, live role/profile)
  hooks/            useFoods, usePullToRefresh, useDebounce
  components/
    layout/         TopBar, DesktopNav, BottomNav, AppShell
    food/           FoodCard, FoodDetailModal, AddFoodForm, StatusStamp, ...
    filters/        SearchBar, FilterBar
    stats/          StatCard, StatsBar
    admin/          PendingUsersList, AllUsersList, AdminFoodsList
    common/         Toast, Avatar, ConfirmDialog, EmptyState, Spinner, ...
  pages/            LoginPage, PendingApprovalPage, HomePage, AddFoodPage,
                    StatsPage, AdminPage, NotFoundPage
  utils/            categories/statuses config, date formatting, cn()
database.rules.json   Security rules (roles + ownership)
firebase.json         Hosting + Realtime Database deploy config
```

## Data model

```
/system/meta
  adminExists: true
  createdAt: 1699999999999

/users/{uid}
  uid, name, email, photoURL
  role: "pending" | "user" | "admin" | "rejected"
  createdAt: 1699999999999

/foods/{foodId}
  name, nameLower, location, category, notes
  imageUrl, imageSource: "themealdb" | "pixabay" | "none"
  status: "to_eat" | "eaten" | "favorite"
  addedBy, addedByName, addedByPhoto
  createdAt, updatedAt
```

## Customizing

- **Categories**: edit `CATEGORIES` in `src/utils/constants.js` — each entry
  is an icon (from `lucide-react`) plus an accent color key.
- **Colors**: the palette lives in `tailwind.config.js` under `theme.colors`
  (`tomato`, `mango`, `basil`, `raspberry`, `cream`, `ink`).
- **Fonts**: Baloo 2 (display), Manrope (body), Space Mono (meta/stats) —
  loaded via Google Fonts in `index.html`.
