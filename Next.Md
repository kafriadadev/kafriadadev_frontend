# Build prompt: KAFRIADA CORE Profile System (3D Rooms and Sport Backgrounds)

## Role
You are a senior mobile and frontend engineer with strong motion design skills. Build the profile system for KAFRIADA CORE, a sports identity and club-management app for African sports. Match the look and motion of the reference prototype, but build it as production code, not a single HTML file.

Reference prototype: https://claude.ai/artifact/H73sMNXwjcvdzC3fs28Qr9
Use it to match behaviour and feel. Do not copy its structure.

## Goal
Every profile in the app (player, coach, team, club, organisation) opens through the same 3D "room" experience:
- The profile is entered by opening two doors in 3D.
- The identity card on the profile tilts toward the finger or pointer, with a glare that follows the touch.
- The banner behind the profile is a professional background for the athlete's sport.
- Users can walk from one profile room to the next in 3D.

## Screens and behaviour

### 1. Profile hub (entry screen)
- A horizontal sport filter bar: All, Football, Basketball, Athletics, Volleyball, Tennis. Selecting a sport filters the list.
- A 3D ring of profile cards. Swipe or tap arrows to rotate. The active card is brighter and has a gold outline; inactive cards are dimmed.
- Each card shows a sport background thumbnail, the name, the profile type, and the sport in small caps.
- "Open door" button opens the active profile. Tapping the active card also opens it.
- Page dots show position in the current filtered set.

### 2. Profile room (detail screen)
- Entry: two door panels swing open in 3D (rotateY on left and right hinges, roughly 1000 ms, ease-in-out) to reveal the room. The room content scales and fades in from depth.
- Exit: the doors close in reverse. The Back button and the Escape key both close the room.
- Walk to next: doors close, the next profile in the filtered set loads behind them, and the doors open again. This is the "walk through houses" effect.

Room layout, top to bottom:
1. Banner (about 250 px tall) with the sport background. Layers move with the pointer or device tilt (parallax, back layer moves more than the mid layer). Sport tag in the top-right corner.
2. Identity card, overlapping the banner. Circular crest with initials, name, sub-line, and up to three tags (first tag in gold). The card tilts up to about 18 degrees on the X axis and 22 degrees on the Y axis toward the touch point, with a radial glare that tracks the finger. It springs back on release.
3. Stats row: three glass tiles with counting numbers. Decimal values keep one decimal place.
4. Section list for the profile type (for example, My Profile, Statistics and Achievements, Career History, Verification for players; Session Plans, Tactics Board, My Squad, Certificates for coaches).
5. "Walk to next room" primary button.

### 3. Sport backgrounds
Each sport has one professional background used in both the hub thumbnail and the room banner. Build them as vector layers (SVG or Skia), not raster photos, so they stay sharp and load fast.

- Football: night or day pitch with alternating mowing stripes, white markings (halfway line, centre circle, penalty box), floodlights, and a dark stand with crowd dots.
- Basketball: hardwood court with orange-brown gradient, red key areas, three-point arc, backboard and rim, and arena lights.
- Athletics: red synthetic track with white lane lines, green infield, and a starting line. Dusk stadium sky.
- Volleyball: blue indoor court with white boundary lines, centre line, and a net with mesh texture. Bright arena sky.
- Tennis: hard court with blue-green surface, service boxes, net, and white baselines.

Add a fallback for any sport not listed: a neutral green stadium with generic markings and the sport name shown as text.

Important: the backgrounds must look professional and restrained. Use gradients and light, not cartoon shapes. Keep text on top readable with a bottom fade.

### 4. Data model
Each profile has:
- id, type (Player | Coach | Team | Club | Organisation), sport, name, sub-line, initials, tags (array), stats (array of label and value pairs), sections (array of icon, label, and meta), accent colour (derived from sport, not hard-coded per profile).

Use mock data from a single fixtures file. Include at least eight profiles across the five sports, with four football profiles covering player, coach, team, and club.

### 5. Motion rules
- Spring physics for page and ring transitions (stiffness about 260, damping about 26).
- Door animation: 1000 ms, ease-in-out-quint. Stagger room content 80 ms after the doors start opening.
- Card tilt: follow the touch with a 16 ms update budget; spring back on release.
- Parallax: layers move in opposite directions, scaled by pointer or gyroscope input.
- Stat counters: 1000 ms ease-out-cubic.
- Reduced motion: when the OS setting is on, replace door swings with a fade, remove tilt and parallax, and keep counters static at their final value.

### 6. Visual system
Keep the existing KAFRIADA tokens:
- Deep green #0B3D1E (base), green #1E7B3A (primary), light green #7CC28F (highlight), KAFRIADA red #D7261E (primary CTA and active nav), gold #E9B949 (verified and featured), ink #0E1A12 (text on light), off-white #F6F8F5.
- Glass: blur 24 px on cards, 32 px on the nav bar, translucent white fill (12 percent on dark), 1 px light border (28 percent).
- Radii: 20 px for cards, 26 px for the nav bar, full radius for pills.
- Typography: Outfit (headings, weights 600 to 800) and Inter (body, weights 400 to 600).

Sport accent colours (used for the room gradient and tags):
- Football #1E7B3A, Basketball #B5532A, Athletics #A8301F, Volleyball #1E5FA8, Tennis #2D6E8A.

### 7. Technical requirements
- Native mobile: React Native with Expo Router, react-native-reanimated for motion and springs, react-native-gesture-handler for swipe and tilt, react-native-skia for the sport backgrounds and glare, expo-blur for glass.
- If web is chosen instead: Next.js with Framer Motion, CSS 3D transforms for doors and tilt, and inline SVG for backgrounds. Use backdrop-filter with a fallback.
- Keep all colours, radii, durations, and springs in the theme and motion modules. No hard-coded values in components.
- Hit targets at least 44 px. Respect safe areas.
- Target 60 fps on a mid-range Android device. Measure door and tilt frame times and report them.
- Accessibility: labels on every control, dynamic type, reduced-motion support, and VoiceOver or TalkBack order that matches the visual order.

### 8. Deliverables
1. Profile hub, profile room, and walk-through flow, wired to the fixtures.
2. Sport background components, one per sport, plus the fallback.
3. Shared components: GlassCard, Tilt3DCard, DoorTransition, SportBanner, RingCarousel, StatTile, Pill, SectionRow, FilterChips.
4. Motion presets and theme tokens in their own modules.
5. A short README: how to run, where the sport list and tokens live, how to add a sport.
6. A list of anything that could not be matched to the prototype, with the reason.

### 9. Build order
1. Theme tokens, motion presets, and fixtures.
2. Sport background components (test each one on its own first).
3. Profile room layout with the identity card, stats, and sections, no motion yet.
4. Tilt and parallax.
5. Door open and close, then walk-through.
6. Ring carousel and sport filters on the hub.
7. Reduced-motion handling, accessibility pass, and performance pass.

### 10. Acceptance checklist
- [ ] All five sport filters work and update the ring.
- [ ] Every profile type opens through the same door transition.
- [ ] Identity card tilts and the glare follows the touch.
- [ ] Each sport shows its own background, and the fallback works for an unknown sport.
- [ ] Walk-through moves to the next profile in the filtered set and wraps at the end.
- [ ] Back button and Escape both close the room.
- [ ] Reduced-motion setting removes door swings, tilt, and parallax.
- [ ] Colours, radii, and durations come from theme and motion modules only.
- [ ] Runs at 60 fps on a mid-range Android device, with frame times reported.

## Open decisions (confirm before or during the build)
1. Platform: native mobile (Expo) or web (Next.js)?
2. Whether the "green carpet" and "red carpet" event styles are a separate feature or part of this build.
3. Whether profiles use real photos. If yes, confirm the source, licensing, and where images are hosted.
4. Whether the sport list is fixed or loaded from the backend.