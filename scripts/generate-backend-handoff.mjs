import fs from "node:fs";

const output = "KAFRIADA-Frontend-Backend-Handoff.pdf";
const W = 612, H = 792, pages = [];
const esc = (s) => s.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
const wrap = (s, n = 92) => {
  const out = [];
  for (const p of s.split("\n")) {
    let line = "";
    for (const word of p.split(/\s+/)) {
      if (line && `${line} ${word}`.length > n) { out.push(line); line = word; }
      else line = `${line} ${word}`.trim();
    }
    if (line) out.push(line);
  }
  return out;
};
function renderPage(title, eyebrow, sections, number) {
  const ops = [];
  const rect = (x, y, w, h, c) => ops.push(`${c} rg ${x} ${y} ${w} ${h} re f`);
  const txt = (s, x, y, size = 10, c = "0.18 0.23 0.20", font = "F1") => ops.push(`BT /${font} ${size} Tf ${c} rg 1 0 0 1 ${x} ${y} Tm (${esc(s)}) Tj ET`);
  rect(0, 0, W, H, "0.985 0.99 0.985"); rect(0, 0, W, 8, "0.10 0.39 0.20");
  txt(eyebrow.toUpperCase(), 54, 730, 8, "0.12 0.46 0.24", "F2");
  txt(title, 54, 698, 22, "0.07 0.19 0.11", "F2"); rect(54, 681, 48, 3, "0.12 0.46 0.24");
  let y = 650;
  for (const [heading, body] of sections) {
    txt(heading, 54, y, 12, "0.08 0.25 0.13", "F2"); y -= 20;
    for (const line of wrap(body, 94)) { txt(line, 54, y, 9.5); y -= 14; }
    y -= 13;
  }
  rect(54, 42, 504, 1, "0.82 0.87 0.83");
  txt("KAFRIADA  /  FRONTEND - BACKEND HANDOFF  /  5 DECEMBER 2026", 54, 27, 7, "0.42 0.48 0.43", "F2");
  txt(String(number), 548, 27, 8, "0.42 0.48 0.43", "F2");
  return ops.join("\n");
}

// Cover
{
  const o = [];
  o.push("0.97 0.99 0.97 rg 0 0 612 792 re f", "0.07 0.22 0.12 rg 0 425 612 367 re f", "0.10 0.39 0.20 rg 0 0 612 8 re f");
  const t = (s, x, y, z, c, f = "F1") => o.push(`BT /${f} ${z} Tf ${c} rg 1 0 0 1 ${x} ${y} Tm (${esc(s)}) Tj ET`);
  t("KAFRIADA", 54, 730, 10, "0.55 0.84 0.61", "F2"); t("V04 FRONTEND / API HANDOFF", 54, 704, 8, "0.78 0.86 0.80", "F2");
  t("IMPLEMENTATION NOTES", 54, 628, 9, "0.55 0.84 0.61", "F2"); t("Frontend UI/UX", 54, 582, 34, "1 1 1", "F2"); t("and backend contracts", 54, 540, 28, "1 1 1", "F2");
  let y = 495; for (const line of wrap("A detailed handoff for the KAFRIADA backend engineer: screens and interactions implemented, existing API flows to preserve, and the confirmed contracts needed for live data.", 72)) { t(line, 54, y, 12, "0.85 0.90 0.86"); y -= 19; }
  o.push("0.77 0.84 0.79 rg 54 328 504 1 re f"); t("PREPARED FOR", 54, 300, 8, "0.12 0.46 0.24", "F2"); t("KAFRIADA backend engineer", 54, 280, 13, "0.08 0.25 0.13", "F2"); t("DATE", 54, 242, 8, "0.12 0.46 0.24", "F2"); t("5 December 2026", 54, 222, 11, "0.20 0.25 0.22");
  t("INTEGRATION PRINCIPLE", 54, 170, 8, "0.12 0.46 0.24", "F2"); y = 148;
  for (const line of wrap("Keep the existing server-side API client, session handling, authorization rules, and backend workflow. Add only confirmed endpoint contracts; keep unconnected screens clearly marked as preview data.", 86)) { t(line, 54, y, 11, "0.20 0.25 0.22"); y -= 17; }
  t("Prepared from the current frontend repository and CORE integration notes.", 54, 62, 8, "0.42 0.48 0.43"); pages.push(o.join("\n"));
}

pages.push(renderPage("Frontend screens and interactions", "01 / delivered UI", [
  ["Platform and shell", "KAFRIADA is a Next.js web frontend with responsive mobile layouts. CORE provides Home, Club, Profile, Community, and Market tabs; a role switch; scroll-aware top bar; unread notification state; and a safe-area aware floating tab bar. The public site header uses a reusable mobile side drawer with Escape, backdrop close, focus handling, and scroll lock."],
  ["Discovery and profiles", "Home includes a swipeable, timed hero; athlete and club search/filter; trending, match, standings, activity, and marketplace previews. /profiles provides a sport-filtered 3D profile ring and /profiles/[id] opens the shared profile room with sport SVG backgrounds, door transitions, pointer tilt, counters, and walk-through navigation."],
  ["Athlete and club workspaces", "Role screens cover athlete affiliation and fixtures; club overview and management modules; coach planning, attendance, and private performance; organization queues and due-process steps; and fan following/preferences. Club modules include profile/QR flip, squad formations, transfers, training, invitations, verification, reports, permissions, and settings."],
  ["Community and Market", "Community includes filters, search, post composer with local image preview, likes, comments, and share controls. Market includes listing filters/search, saved items, a sample basket and review sheet, plus organization/club compose forms. No checkout or post is submitted to a live service from these previews."],
  ["Current frontend refinements", "Profile shortcuts point to existing account, athlete details, verification, and profile-room routes. Club settings include admin invitation preview, notification/security controls, support routes, and a confirmed sign-out using the existing signOutAction. Transfer review has details and a separate confirmation step. Dashboard metrics animate unless reduced motion is enabled."],
  ["Routes and source", "CORE entry /core redirects to /core/home. Tabs use /core/[tab]; role modules use /core/club/[module]; the end card is /core/end-card. Profile rooms are /profiles and /profiles/[id]. CORE routes currently receive CORE_PREVIEW_DATA through CoreDataSource in coreData.ts."],
], 2));

pages.push(renderPage("Existing backend integration surface", "02 / current API", [
  ["API boundary", "src/lib/api.ts is the established server-side client. Its call helper centralizes URL construction, JSON handling, timeout, and ApiError behavior. Keep API requests in server components/actions or server-only helpers; do not move the internal key or session token into client-side React code."],
  ["Identity and account functions", "Existing functions include register, signIn, signOut, getMe, send/confirm phone and email codes, sendResetCode/resetPassword, getMyAthleteDetails/updateMyAthleteDetails, getProfile, getQrSvg, and getMyClubs/answerInvitation."],
  ["Club functions", "Existing functions include registerClub/signUpClub/updateClub/getClub, findPlayer/invitePlayer/removePlayer, getMyClubs/answerInvitation, getClubVerification/uploadClubDocument/startClubPayment/resubmitClubVerification, plus athlete and club payment functions."],
  ["Administration and public operations", "The client also covers searchAthletes, coordinator dashboard, admin users/roles/clubs, verification/review queues and decisions, audit logs, card batches/print marking, settlement/CSV, rollout/LGA management, privacy requests, payment lookups/reversals, and image/file helpers."],
  ["Session and latency", "Sessions remain opaque httpOnly cookies managed by src/lib/session.ts. Existing private/changing API calls are uncached and use a 10-second deadline. An unreachable backend can therefore hold an API-backed request close to that timeout. CORE preview routes currently avoid adding such requests."],
  ["Local API configuration", "The example KAFRIADA_API_URL is http://127.0.0.1:8010. An earlier local diagnostic found that port closed at that time; recheck the current backend process and .env.local value before troubleshooting an API-dependent page."],
], 3));

pages.push(renderPage("Contracts needed for remaining features", "03 / backend collaboration", [
  ["Community and social", "Need feed filters and pagination, post detail/create/edit/delete, media upload, like/unlike, comments, share identifiers, moderation/reporting, and visibility rules by role."],
  ["Marketplace and commerce", "Need listing search/category/detail and seller states; listing management; contact or purchase behavior; basket/order/checkout lifecycle; payment references; and cancellation/refund rules. Existing payment APIs do not define marketplace orders."],
  ["Transfers and approvals", "Need request create/detail and incoming/outgoing/history queries; window rules; club decision; athlete consent; governing-body decision; document review; rejection reasons; status history; and audit semantics. Club approval is not final approval."],
  ["Competition, teams, training", "Need competition eligibility/registration, fixtures/results/scores/standings, team and roster updates, formation save, session planning, attendance, and private coach-assessment visibility."],
  ["Notifications and roles", "Need unread counts/list/read operations, event types, preference storage, and server-authorized roles/scopes. The frontend role query parameter is only a preview selector, never authorization."],
], 4));

pages.push(renderPage("Contract checklist and integration sequence", "04 / implementation contract", [
  ["Specify each operation", "Provide HTTP method and path; request/response JSON examples; authentication/session requirements; permitted roles and jurisdiction scope; validation and error codes; pagination/filter/sort rules; audit behavior; idempotency; and upload limits. OpenAPI plus realistic examples is preferred."],
  ["Keep response models predictable", "Each resource should have a stable id, explicit status enum, created/updated timestamps, actor or owner reference, and clearly defined permission-sensitive fields. Define pagination (cursor or page, hasMore) and the error shape once for reuse."],
  ["Add the adapter in stages", "1. Confirm the contract. 2. Add typed functions to src/lib/api.ts. 3. Map wire DTOs in coreData.ts. 4. Load data in the server route/action. 5. Pass the view model to UI components. 6. Connect writes with authorization and audit behavior. 7. Remove preview labels only after the full flow is live."],
  ["Preserve security and backend ownership", "Keep the API server-side and reuse the opaque httpOnly session cookie. The API remains authoritative for permissions, role scope, final transfer decisions, payment state, and audit logs. Never expose KAFRIADA_INTERNAL_KEY or session tokens in browser bundles."],
  ["Frontend contract ownership", "CoreDataSource in coreData.ts is the UI-facing model. Screen components should consume that model, not raw API payloads. This lets the backend wire contract evolve without spreading endpoint details through the UI."],
], 5));

pages.push(renderPage("Performance, setup, and next steps", "05 / implementation notes", [
  ["Frontend verification", "npm.cmd run typecheck passes after the latest CORE UI updates. git diff --check passes. This handoff does not claim a browser/device acceptance run or a 60 fps Android measurement."],
  ["Why some pages feel slow", "Development route compilation and backend waits are separate costs. The dev script uses Next.js Turbopack. Existing API requests have a 10-second deadline and no caching for private/changing records. CORE fixture routes should not wait on the backend unless a future integration explicitly loads live data."],
  ["Run locally", "From the repository root run npm.cmd run dev, then open http://localhost:3000/core/home. Configure KAFRIADA_API_URL in .env.local for the local backend. Restart Next after changing next.config.ts or the dev script. Use production build/start, not dev-server timings, for production performance comparisons."],
  ["Scope protection", "This work is frontend UI and API-boundary preparation. No backend source, database schema, endpoint behavior, or authorization policy was changed. The existing sign-out UI uses signOutAction; other CORE actions stay in local preview state until APIs exist."],
  ["Backend engineer action", "Please return the endpoint contracts and confirm which feature to wire first. The frontend can then implement a single typed server-side adapter and replace that feature's fixture records without changing screen components or the existing account flow."],
  ["Repository references", "src/lib/api.ts | src/lib/session.ts | src/components/core/CoreWorkspace.tsx | src/components/core/coreData.ts | src/components/core/README.md | src/app/core/"],
], 6));

const objs = [];
const add = (s) => (objs.push(s), objs.length);
const catalog = add(""); const pageTree = add("");
const helv = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
const bold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
const pageIds = [];
for (const page of pages) {
  const stream = Buffer.from(page, "ascii");
  const streamId = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  pageIds.push(add(`<< /Type /Page /Parent ${pageTree} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${helv} 0 R /F2 ${bold} 0 R >> >> /Contents ${streamId} 0 R >>`));
}
objs[catalog - 1] = `<< /Type /Catalog /Pages ${pageTree} 0 R >>`;
objs[pageTree - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
let pdf = "%PDF-1.4\n%KAFRIADA\n", offsets = [0];
for (let i = 0; i < objs.length; i++) { offsets.push(Buffer.byteLength(pdf, "ascii")); pdf += `${i + 1} 0 obj\n${objs[i]}\nendobj\n`; }
const xref = Buffer.byteLength(pdf, "ascii");
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
for (const n of offsets.slice(1)) pdf += `${String(n).padStart(10, "0")} 00000 n \n`;
pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
fs.writeFileSync(output, Buffer.from(pdf, "ascii"));
console.log(`Created ${output} with ${pages.length} pages.`);
