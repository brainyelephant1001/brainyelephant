# ESOL restoration status — development staging only

Branch: `esol-secure-restoration` (not deployed to the live GitHub Pages site).

## Recovered source
The existing `esol-complete-working-course` branch contains authentic revision-3 curriculum and lesson assets for all five levels: Entry 1, Entry 2, Entry 3, Level 1 and Level 2. The authored content contains 105 teaching units and 1,050 contextual practice activities, as described in `esol/COURSE-STATUS.md`.

The shared course runtime, styles, catalogue, curriculum planning metadata and revision audit have been copied to this staging branch. **Full paid lesson JSON has not been copied to the live main branch**.

## Critical access-control warning
This GitHub repository and its older course branch may be publicly readable. The full lesson JSON currently exists on `esol-complete-working-course` and could be available to anyone with repository access. Merely putting content on a non-default GitHub branch or hiding links is **not** copy protection.

Before selling access, move proprietary teaching assets to private, authenticated delivery (private Supabase Storage + an authorised backend, or a private server); ensure private Git history and public source archives are considered in the migration plan. GitHub Pages cannot safely serve paywalled material stored as public static files.

## Required next steps
1. Select a truly private content repository or private asset storage.
2. Migrate existing authentic lessons there without overwriting their source of truth.
3. Adapt the browser course runtime to fetch lesson banks only after a trusted server verifies user sign-in and approved entitlement.
4. Run all five levels through browser and content tests; fix navigation/progress and final practice.
5. Test a controlled Tide payment, manual approval, protected delivery and revocation.
6. Only after completion, activate checkout on the live site. No customers should pay yet.

This branch is a development staging area, not a released paid course.
