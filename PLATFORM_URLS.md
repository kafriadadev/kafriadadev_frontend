# Platform pages and URLs

Start the app with `npm run dev` and open the links below at `http://localhost:3000`. Replace bracketed values such as `[kuid]` and `[id]` with real test records. Some pages require a signed-in account or a particular role.

## Public pages

- [Home](http://localhost:3000/)
- [Register](http://localhost:3000/register)
- [Find a player](http://localhost:3000/find) — enter a KUID to open the player's profile.
- Player profile: [http://localhost:3000/a/[kuid]](http://localhost:3000/a/TEST-KUID)
- [Sign in](http://localhost:3000/sign-in)
- [Forgot password](http://localhost:3000/forgot)
- [Privacy](http://localhost:3000/privacy)

## Registration and account

- Registration confirmation: [http://localhost:3000/register/confirm](http://localhost:3000/register/confirm)
- [Registration complete](http://localhost:3000/register/done)
- [Verify account](http://localhost:3000/verify)
- [My account](http://localhost:3000/me) — sign-in required.
- [Payments](http://localhost:3000/payments)
- [Pay](http://localhost:3000/pay)
- [Assist with payment](http://localhost:3000/assist-pay)
- [Review](http://localhost:3000/review)

## Clubs

- [My clubs](http://localhost:3000/clubs) — sign-in required.
- [Register a club](http://localhost:3000/clubs/register)
- [New club](http://localhost:3000/clubs/new)
- Club details: [http://localhost:3000/clubs/[id]](http://localhost:3000/clubs/TEST-ID)
- Edit a club: [http://localhost:3000/clubs/[id]/edit](http://localhost:3000/clubs/TEST-ID/edit)
- Invite members: [http://localhost:3000/clubs/[id]/invite](http://localhost:3000/clubs/TEST-ID/invite)
- Verify a club: [http://localhost:3000/clubs/[id]/verify](http://localhost:3000/clubs/TEST-ID/verify)

## Coordinator pages

These generally require a coordinator or administrator account.

- [Coordinator dashboard](http://localhost:3000/coordinator)
- [Find players](http://localhost:3000/coordinator/find)
- [Cards](http://localhost:3000/coordinator/cards)
- [Settlement](http://localhost:3000/coordinator/settlement)

## Admin pages

These require an administrator account.

- [Admin home](http://localhost:3000/admin)
- [Users](http://localhost:3000/admin/users)
- User details: [http://localhost:3000/admin/users/[id]](http://localhost:3000/admin/users/TEST-ID)
- [Clubs](http://localhost:3000/admin/clubs)
- [Club verification](http://localhost:3000/admin/club-verification)
- [Audit](http://localhost:3000/admin/audit)
- [Data requests](http://localhost:3000/admin/data-requests)
- [Payment reversal](http://localhost:3000/admin/reversal)
- [Revoke access](http://localhost:3000/admin/revoke)
- [Rollout](http://localhost:3000/admin/rollout)
- Revoke a club: [http://localhost:3000/admin/clubs/[id]/revoke](http://localhost:3000/admin/clubs/TEST-ID/revoke)

## Cards and utility pages

- Player card: [http://localhost:3000/card/[kuid]](http://localhost:3000/card/TEST-KUID)
- [Offline page](http://localhost:3000/offline)
- [Offline server page](http://localhost:3000/offline/server)
- [Unavailable page](http://localhost:3000/unavailable)
- [Style guide](http://localhost:3000/styleguide)
- [Style guide components](http://localhost:3000/styleguide/components)
- [Style guide figures](http://localhost:3000/styleguide/figures)

## Supporting URLs

These serve files or data rather than full pages.

- Card image: `/card/[kuid]/card.png`
- Card PDF: `/card/[kuid]/card.pdf`
- QR image: `/qr/[kuid]`
- Player photo: `/photo/[kuid]`
- Social preview image: `/og/[kuid]`
- Coordinator cards PDF: `/coordinator/cards/pdf`
- Coordinator settlement CSV: `/coordinator/settlement/csv`
- Admin data export: `/admin/data-requests/export`
