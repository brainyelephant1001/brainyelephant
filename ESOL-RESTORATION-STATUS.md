# Brainy Elephant ESOL — secure restoration status (28 November 2026)

**Status: development branch only. Public checkout and lessons remain closed.**

## Completed
- Recovered the genuine revision-3 ESOL curriculum from `esol-complete-working-course`.
- Migrated the five authentic lesson banks into the **private Supabase database** (`brainy-elephant-esol`), in `be_esol_private_lesson_chunks`.
- Verified **210 lessons in each of five banks** (1,050 practice activities total, across 105 teaching units).
- Verified Postgres RLS is enabled and neither anonymous nor signed-in client roles have direct SELECT rights on the private lesson table.
- Deployed `esol-secure-lessons` Edge Function to return a bank only for a confirmed signed-in account with active entitlement, or an authorised administrator. The function verifies the user JWT in code and uses the service role privately server-side.
- Updated `esol/course.js` on **this development branch** to fetch banks from the protected function instead of public `/assets/lessons.json`.
- Staged the authenticated course loader, dashboard, five level pages, portfolio, guide, and final practice test. Live main branch remains unchanged.

## Security limitations and release blockers
- The older public GitHub branch `esol-complete-working-course` **still contains publicly readable course JSON**. The migration does not erase Git history or copies already accessible from the public repository. Protection of future delivery is in place on the staged build, but existing copies cannot be made private by this database migration alone. Moving the repository assets out of public GitHub may require repository restructuring/history clean-up; review before deleting any source.
- Browser interaction and actual authenticated download using a learner account still require end-to-end testing. Deployment of the Edge Function is not a substitute for that test.
- The old `/api/esol/progress` calls have been replaced in the staged runtime with Supabase `be_esol_progress` reads and inserts. Row-level policies permit writing only the signed-in learner’s own progress and only with active entitlement or verified administrator status. **End-to-end browser testing across devices is still required.** Draft answers remain local to the browser.
- Paid course access is not launched, and the manual Tide approval flow still requires a controlled real-payment verification test. No customer payments should be taken until content, account rights, and refund/revocation flows are tested.
- Price rollover from £29.99 to £49.99 must be updated at Tide checkout as well as on site; website copy alone does not change Tide charge.

## Next actions
1. Verify the revised Supabase progress sync and all five course pages and assessments using an administrator test session.
2. Ensure lesson data is no longer served directly by any public GitHub branch or website; consider migration into a genuinely private source repository and required history policy.
3. Complete review/revocation and learner-facing delivery flow; perform controlled end-to-end checks.
4. Only then selectively merge tested frontend files and enable public enrolment.
