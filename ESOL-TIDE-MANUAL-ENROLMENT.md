# Brainy Elephant ESOL — Tide manual-enrolment procedure (draft)

Status: **MANUAL TIDE CHECKOUT LINK PUBLISHED IN GITHUB** (28 November 2026). Customer payments require manual reconciliation and approval. Live checkout availability and a completed end-to-end paid enrolment have not been independently verified. This is an operational procedure, not an automated payment integration.

## Payment source
- Tide product: Brainy Elephant ESOL Course, introductory price £29.99.
- Tide checkout: https://pay.tide.co/products/brainy-elep-fbgXICZz
- Tide does not yet have a verified supported payment webhook for this setup.
- Never accept a customer's screenshot, email receipt or claimed reference as proof of payment. Confirm it directly in the authenticated Tide dashboard.

## Proposed manual sequence
1. Before taking payments, confirm that the ESOL lessons and assessments are available through **protected, working** learner accounts; test the entire flow with a non-paying test account. Current ESOL GitHub Pages account/lesson pages are marked testing and cannot yet deliver paid content.
2. Customer creates a learner account and is clearly told that access is activated only after staff checks payment; show the expected fulfilment timeframe and a support contact. Do not collect payment-card details or passwords.
3. Customer purchases through Tide's hosted checkout. Customer provides only a transaction reference and their learner-account email via a secure support form/channel; do not treat the reference as proof.
4. Staff checks Tide for a **completed** transaction, correct amount/product, date, and that the transaction was not previously assigned or refunded. Match the verified purchase to the intended learner. Resolve ambiguous transactions before activation.
5. Record the provider transaction ID, learner ID, status, timestamp and course offer in restricted database tables. Prevent duplicate transaction use. Only a trusted administrator/service-role process may create or update entitlements; the browser must never write its own paid status.
6. Activate the learner's entitled access only after verification, test sign-in, and send confirmation to the learner. Retain a clear refund/dispute/revocation procedure.
7. Handle failed, refunded, duplicate, chargeback or mismatched payments before/after activation. Maintain auditability without placing customer or payment personal data in GitHub.

## Database
The dedicated Supabase project is `brainy-elephant-esol`. Existing RLS-enabled tables include `be_esol_learners`, `be_esol_entitlements`, `be_purchase_records`, and `be_access_grants`. Use a reviewed administrative workflow rather than unauthenticated website changes. Verify that access checks are enforced server-side: files on publicly hosted GitHub Pages cannot be made private merely by hiding links or using JavaScript.

## Release gates
- [ ] Working learner registration and login
- [ ] Private course content actually access-controlled
- [ ] Trusted manual-payment reconciliation and transaction de-duplication
- [ ] Admin-only entitlement activation/revocation tested
- [ ] Customer support and clearly disclosed activation time
- [ ] Test order / end-to-end fulfilment and refund checks
- [ ] Introductory price change from £29.99 to £49.99 handled at Tide when offer expires (7 May 2027), not just changed in website copy

The website code now links to Tide checkout and explains manual activation. Do not claim an automated purchase-to-access flow or automatic confirmation emails. Before relying on this commercially, verify the published checkout and account-registration pages in a live browser and a real approved learner account. If any part fails, pause new sales and resolve it promptly.
