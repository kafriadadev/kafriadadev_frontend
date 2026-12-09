# Build Prompt: KAFRIADA CORE (Complete App, All Screens)

## 1. Role
You are a senior mobile and frontend engineer with strong motion design skills. Build KAFRIADA CORE, a sports identity and club-management app for African sports, covering every screen below. The app must look premium and use glass surfaces, 3D depth, and fluid motion on every screen, as specified in section 6.

Build as production code with reusable components, a theme module, a motion module, and fixture data. Do not build a single-file prototype.

Reference prototype for profile behaviour and feel (match its behaviour, not its structure): https://claude.ai/artifact/H73sMNXwjcvdzC3fs28Qr9

## 2. Product summary
One ecosystem, two account types sharing one shell:
- Athlete account: discover clubs, tournaments, and players; manage a verified athlete identity with stats and a QR code; follow the community; browse the marketplace and transfer market.
- Club account: manage the club identity, athletes, teams, coaches, squad, transfers, and league registration, plus the same community and marketplace.

Taglines: "One Account. One Athlete Identity. One Ecosystem." and "Let's Technologize Africa."
Brand: Kowaguru Technology Limited.

## 3. Platform and stack
Default: React Native with Expo Router.
- react-native-reanimated (motion, springs, shared elements)
- react-native-gesture-handler (swipe, tilt, drag)
- react-native-skia (sport backgrounds, glare, 3D shading)
- expo-blur (glass backdrop)
- expo-linear-gradient (gradients)
- react-native-svg (icons, pitch diagrams, QR rendering)

If the client chooses web, use Next.js with the App Router, Framer Motion, CSS 3D transforms, inline SVG, and backdrop-filter with a fallback. Apply the same design rules either way.

Target: 60 fps on a mid-range Android device. Support iOS and Android phones (390 px design width) and scale up to tablet.

## 4. Shell (both account types)

### 4.1 Bottom navigation
Five tabs: Home, Club, Profile, Community, Market.
- Floating glass bar, 26 px radius, inset 12 px from the bottom, respects safe area.
- Active tab: red (#D7261E) icon and label, with a sliding red indicator behind it that springs between tabs.
- Athlete account: the Club tab opens My Club.
- Club account: the Club tab is the main hub (Club Dashboard).
- Badges on Community when there are unread notifications.

### 4.2 Top bar
- Left: KAFRIADA wordmark with CORE in orange. On Community and Marketplace, show the screen title instead.
- Right: notification bell with numeric badge, plus a context action (settings gear on Profile, search on Community, cart on Marketplace, admin icon on club screens).
- Glass background that starts transparent and becomes more opaque as content scrolls beneath it.

### 4.3 Role switch
A single account model with a role (athlete or club). Both roles use the same shell and components; only screen content differs.

## 5. Screens

### 5.1 Athlete account

**A1. Home (sports discovery)**
- Hero carousel: a player image with the headline "One account. One athlete identity. One ecosystem." and a red "Join KAFRIADA" CTA. Auto-advance every 5 seconds, page dots, swipe. Parallax between the image and text layers.
- Entry grid, 3 by 2: Athletes, Clubs, Tournaments, KAFRIADA EDU, Scout, More. Glass tiles with 3D press (tilt on touch, spring back).
- "Trending Players" row: circular avatars with rank badges 1, 2, 3, name, and position. Horizontal scroll with snap.
- "Latest Updates" glass card with the club crest, time, and a preview line.

**A2. My Club (athlete view)**
- Club crest, name, state, verified badge.
- Three glass stat tiles: athletes, coaches, teams (counters animate on entry).
- Segmented tabs: Club Info | Upcoming Matches.
- Club Info: location, league, phone rows in glass.
- Upcoming Matches: fixture cards with date, opponent, and kick-off time.
- Primary green "View Club Profile" button.
- Club Activities feed: glass post cards with timestamps and hashtags.

**A3. Profile (athlete identity)**
- Opens through the profile room pattern (section 7).
- Large circular photo with verified badge. Gold verified ring. The photo sits on a 3D card that tilts with touch and carries a glare.
- Name, ID (KAF-2026-001234 format), "Verified Athlete" gold pill, tags: position, state.
- Three stat tiles: matches, goals, assists.
- Menu list (glass rows): My Profile, Statistics & Achievements, Career History, My QR Code, Verification, Settings.
- My QR Code row opens a QR card that flips in 3D (front: QR code and tagline, back: ID and name).

**A4. Community (social feed)**
- Filter chips: All (red when active), Athletes, Clubs, Organizations. Single select with a sliding highlight.
- Composer: glass pill with avatar, "Create a post...", and camera button.
- Post cards (glass): author with avatar and verified check, timestamp, text with coloured hashtags, optional media with rounded corners, reaction bar (like, comment, share with counts).
- Like button: heart or thumb pops with a spring scale and count increment.
- Feed items stagger in and scale from 0.97 to 1 as they enter the viewport.

**A5. Marketplace (products and transfers)**
- Search bar (glass) with placeholder "Search products, services...".
- Segmented tabs: Products | Services | Transfers.
- Promo banner: "Official KAFRIADA Jerseys" with a 3D-tilting jersey image and a "Get Yours Today!" line.
- Top Categories: Football Boots, Sports Equipment, Services. Glass tiles with 3D lift on press.
- Transfer Market: glass card with player silhouette, position, "Available for Transfer" status, and a green "View" button.

### 5.2 Club account

**B1. Home dashboard:** Same layout as A1 with club content: club-focused trending and latest updates.

**B2. Club dashboard**
- Club crest with verified badge, name, tagline "Together We Win", location.
- Glass stat row: athletes, coaches, teams, matches.
- Club Management grid (six glass tiles, 3D press): Club Profile, Athlete Management, Team Management, Coach Management, Transfer Management, League Registration. Each tile shows a line icon.
- Next Match card: opponent, date, time.
- "View All Activities" primary button.

**B3. My club profile**
- Opens through the profile room pattern (section 7).
- Crest with 3D turn on tap.
- Overview | About tabs (animated underline).
- Squad photo strip with parallax.
- Club information rows: location, phone, email.
- QR code card with "Scan to view club profile". Flips in 3D on tap.

**B4. Community:** Club posts and a "League registration open" banner with a 3D-tilting trophy image.

**B5. Marketplace:** Club services (Coaching, Photography, Training) in glass tiles, transfer market card, featured jersey with price in Naira (₦15,000 format).

**B6. Club management (full panel)**
- Header: crest, name, verified club, state, and stat tiles (athletes, coaches, teams, matches).
- "Management Menu" bar, then glass rows: Club Profile, Athlete Management, Team Management, Coach Management, Transfer Management, League Registration, Reports & Analytics.

**B7. My squad (formation view)**
- Segmented control: Players | Formation.
- Formation view: a 4-3-3 pitch in 3D perspective (rotateX about 35 degrees). Players are raised glass discs at different depths, each showing the position code and shirt number (LW #11, CF #9, RW #7, CM #8, CDM #6, CM #14, LB #3, CB #5, CB #4, RB #2, GK #1).
- Tap a player to open a glass sheet with name, position, and stats.
- Formation should be editable (drag players, or choose a formation from a list). Confirm in section 10.

**B8. Transfer management**
- Segmented tabs: Incoming | Outgoing | History.
- Transfer Window card: "Open" with a pulsing green dot and "Ends: 31 Dec 2026."
- Request cards (glass): player avatar, from and to clubs, date, type (Permanent or Loan), status pill (Pending in amber, Approved in green with a draw-in check).
- Actions: View Details (glass secondary) and Approve (green primary). Approve triggers a spring confirmation.

**B9. Club settings**
- Account Settings: Club administrators (Manage admins), Notifications (Club and league alerts).
- Security: Change Password, Two-Factor Authentication.
- Support: Help & Support, Contact Us.
- Red full-width Logout button at the bottom, with a confirmation sheet.

**B10. End card:** Full-screen KAFRIADA CORE logo with the taglines. Used as the closing screen of onboarding and the splash. The logo animates in with a 3D rise.

## 6. Glass and 3D rules (apply on every screen)

### 6.1 Glass
- Backdrop blur: 24 px on cards and tiles, 32 px on the nav bar and sheets.
- Saturation 140 percent behind glass so brand green and red show through.
- Fill: white at 12 percent on dark backgrounds, white at 55 percent on light backgrounds.
- Border: 1 px white at 28 percent. Inner top highlight: 1 px white gradient.
- Radius: 20 px cards, 26 px nav bar, 28 px sheets, full radius for pills.
- A faint noise texture (3 percent) on large glass surfaces to avoid banding.
- A moving sheen across cards on hover or focus.

Glass needs something behind it. Every screen must have a layered background: the brand green gradient with soft colour orbs, or a sport background on match and profile screens.

### 6.2 3D
Apply these where each one fits:
- Profile identity card: tilts up to 18 degrees on X and 22 degrees on Y toward the touch, with glare.
- Profile entry: two-door open and close (section 7).
- Hero carousel: layered parallax (background, athlete, text).
- Crests and athlete photos: a slow 3D turn that pauses on tap.
- QR cards: flip in 3D.
- Squad pitch: perspective view with raised player discs.
- Profile hub: 3D ring carousel of profile cards.
- Tile and button press: scale to 0.97 with a spring back, plus a small tilt on touch.
- Jersey and boot images on the marketplace: slight 3D tilt on touch.

### 6.3 Motion (every screen)
- Page transitions: spring (stiffness about 260, damping about 26), shared-element transitions where a thumbnail becomes a header (player avatar to profile, club crest to club profile).
- Lists: staggered entry, 40 ms between items, fade and rise 12 px.
- Stat counters: 1000 ms ease-out-cubic on first view.
- Status pills: Pending pulses; Approved draws a check.
- "Transfer window open" dot pulses continuously.
- Timing: 180 to 320 ms for UI, up to 600 ms for hero and shared elements. Never block input during animation.

### 6.4 Reduced motion
When the OS reduce-motion setting is on: remove 3D tilt, parallax, the ring spin, and door swings (replace with fades), stop looping pulses, and show counters at their final value.

## 7. Profile room system (all profile types)

Every profile (player, coach, team, club, organisation) uses the same room. This is the behaviour of the prototype.

- **Entry:** two door panels swing open in 3D (rotateY on left and right hinges, about 1000 ms, ease-in-out-quint) to reveal the room. Room content scales and fades in from depth, staggered 80 ms after the doors start moving.
- **Exit:** doors close in reverse. The Back button and a swipe-down gesture both close the room.
- **Walk to next:** doors close, the next profile in the current filtered set loads behind them, and the doors open again. Wrap from last to first.
- **Banner:** about 250 px tall, sport background (section 8). Layers move with pointer or gyroscope input, with the back layer moving more than the mid layer. A sport tag sits top-right in gold outline.
- **Identity card:** overlaps the banner. Circular crest with initials, name, sub-line, up to three tags (first tag gold). Tilts toward the touch with a glare that tracks the finger. Springs back on release.
- **Stats:** three glass tiles with counters. Decimals keep one place.
- **Sections:** list of rows that depends on type. Players: My Profile, Statistics & Achievements, Career History, Verification. Coaches: Session Plans, Tactics Board, My Squad, Certificates. Teams: Squad, Formation, Fixtures, Team Stats. Clubs: Club Profile, Athlete Management, Transfer Management, League Registration.
- **Primary action:** "Walk to next room" button at the bottom.

## 8. Sport backgrounds

Each sport has one professional background, used in the hub thumbnail and the room banner. Build as vector layers (Skia or SVG), not raster photos.

- Football: night or day pitch, alternating mowing stripes, white markings (halfway line, centre circle, penalty box), floodlights, dark stand with crowd dots.
- Basketball: hardwood court in orange-brown gradient, red key areas, three-point arc, backboard and rim, arena lights.
- Athletics: red synthetic track with white lane lines, green infield, starting line, dusk stadium sky.
- Volleyball: blue indoor court, white boundary lines, centre line, net with mesh texture, bright arena sky.
- Tennis: hard court in blue-green, service boxes, net, white baselines.
- Fallback for any other sport: neutral green stadium with generic markings and the sport name as text.

Keep them restrained and professional: gradients and light, no cartoon shapes. Add a bottom fade so text stays readable.

Sport accent colours: Football #1E7B3A, Basketball #B5532A, Athletics #A8301F, Volleyball #1E5FA8, Tennis #2D6E8A. Derive accents from the sport, not per profile.

## 9. Data and fixtures

A single fixtures module with:
- Profiles (at least eight, across all five sports, including four football profiles: player, coach, team, club).
- Clubs, matches, transfers (with statuses), posts, products, squad players with positions and shirt numbers, notifications, and settings.
- Each profile: id, type, sport, name, sub-line, initials, tags, stats, sections, and status.

Use the mockup data where it is clear: Birnin Kudu FC, Jigawa State, Yarouba Ibrahim (KAF-2026-001234), Abdullahi Yusuf (transfer), Ahmed Musa (transfer market), Kano Rangers FC, Jigawa FA, Dutse United, and "Birnin Kudu vs Dutse United, Sat 6 Dec 2026, 4:00 PM."

Make every data source swappable for a real API later. Components must not import fixtures directly; they take props from screens, and screens take data from a data layer.

## 10. Open decisions (use the default and state it in the README)
1. Default platform: React Native with Expo. Confirm or switch to Next.js.
2. Mockup inconsistencies. Defaults: use "Ibrahim Sani" for the trending midfielder; use "12 Matches" for the club's match count and "12 Athletes" nowhere (athletes is 125); keep the 4-3-3 formation as the default with editing optional.
3. Photography: use placeholder avatars and generated sport backgrounds until real images are supplied. Make image sources configurable.
4. Currency: Naira (₦), formatted with thousands separators.
5. Language: English only, with strings in a locale file for later translation (Hausa and others).
6. Authentication and verification: stub the flows and expose them as screens. The real provider is decided later.
7. Whether the "green carpet" and "red carpet" event styles are in this build. Default: out of scope; leave a theme hook.

## 11. Technical requirements
- Keep every colour, radius, blur, spacing value, duration, and spring in the theme and motion modules. No hard-coded values in components.
- Type scale: 34, 28, 22, 18, 16, 14, 12. Headings in Outfit (600 to 800). Body in Inter (400 to 600). Stat numbers use tabular figures.
- 4 px spacing grid. Screen padding 16 px. Card gap 12 px. Minimum touch target 44 px.
- Safe-area insets on top bar, nav bar, and sheets.
- Accessibility: a label on every control, dynamic type, a logical focus and reading order, screen-reader descriptions for images and QR codes, sufficient contrast on glass (test text over blurred backgrounds).
- Performance: 60 fps on a mid-range Android device. Lazy-load sport backgrounds. Use image caching. Skeleton loaders for lists. Offline support for cached screens. Report frame times for the door transition, tilt, and ring.
- Error states: empty states for every list, retry on network failure, and a clear message for failed transfers.

## 12. Components (shared)
GlassCard, GlassNav, GlassSheet, GlassTopBar, Pill, StatTile, Avatar, VerifiedBadge, Tilt3DCard, FlipCard, DoorTransition, SportBanner, RingCarousel, HeroCarousel, FilterChips, SegmentedControl, SectionRow, PostCard, ProductTile, TransferCard, RequestCard, PitchView, PlayerDisc, EmptyState, SkeletonLoader, PrimaryButton, SecondaryButton, DestructiveButton, Toast.

## 13. Deliverables
1. The full app: shell, all athlete screens (A1 to A5), all club screens (B1 to B10), and the profile room flow.
2. Theme, motion, and fixtures modules.
3. Shared components (section 12) with a short usage example each.
4. Sport background components with the fallback.
5. Navigation wired end to end, including the role switch.
6. A README: how to run, folder structure, where tokens and fixtures live, how to add a sport, and how to swap fixtures for an API.
7. A list of anything that could not match the mockups exactly, with the reason.

## 14. Build order
1. Theme tokens, motion presets, fixtures, and the glass primitive. Review the glass on a sample screen.
2. Shell: bottom nav, top bar, role switch, and the end card.
3. Athlete screens A1 to A5.
4. Profile room system (doors, identity card tilt, walk-through) and sport backgrounds.
5. Club screens B1 to B10, including the 3D squad pitch and transfer flows.
6. Community and marketplace interactions (like, filter, composer, approve).
7. Motion polish, reduced-motion handling, accessibility pass, and performance pass.
8. README and gap list.

## 15. Acceptance checklist
- [ ] Shell works on both account types, with role switch.
- [ ] All athlete screens (A1 to A5) and all club screens (B1 to B10) are reachable and match the mockup layout.
- [ ] Every screen shows glass surfaces over a layered background.
- [ ] 3D effects present on: hero, profile identity card, QR flip, crest turn, squad pitch, profile hub ring, tile press.
- [ ] Profile room opens and closes with the door transition for every profile type.
- [ ] Walk-through moves to the next profile and wraps.
- [ ] Each sport shows its own background; the fallback works for an unknown sport.
- [ ] Transfer approve and status pills work, with Pending and Approved states.
- [ ] Empty, loading, and error states exist on every list.
- [ ] Reduced motion removes 3D, parallax, the ring spin, and door swings.
- [ ] All colours, radii, and durations come from the theme and motion modules.
- [ ] 60 fps on a mid-range Android device, with frame times reported.
- [ ] README and gap list delivered.