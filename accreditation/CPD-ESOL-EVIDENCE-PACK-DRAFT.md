# Brainy Elephant Ltd — CPD Accredited evidence preparation pack

**Working draft — 16 December 2026**  
**Provider:** Brainy Elephant Ltd (company no. 17604994)  
**Programme under review:** Brainy Elephant ESOL / *English for Everyday Life* (Entry 1 to Level 2)  
**Existing CPD Accredited application reference:** APP-00445 (reported from application conversation; verify against application acknowledgement before submission)  
**Accreditation status:** **Not accredited.** This document is an internal preparation pack, not an approved submission or certificate.

## 1. Scope and accreditation distinction

The proposed activity is a self-paced online English-language learning programme for adult learners, with five levels corresponding to Entry 1, Entry 2, Entry 3, Level 1 and Level 2. Reading, Writing and Speaking & Listening are covered.

**Decision required from CPD Accredited:** whether they will assess the whole five-level programme as one activity or separately defined courses/levels. The application and certificate wording must match that decision. No CPD hours or credits should be claimed until a time audit has been completed.

CPD course accreditation is **not** an Ofqual-regulated ESOL Skills for Life qualification. Regulated qualifications require a separately approved awarding-body pathway and appropriate assessments.

## 2. Verifiable implementation evidence (GitHub default branch, checked 16 Dec 2026)

| Evidence | Source | What it supports | Limitation |
|---|---|---|---|
| Curriculum catalogue | `learn/curriculum/catalogue.json` | ESOL audience Entry 1–Level 2; reading, writing, speaking and listening; not yet accredited | Broad outline, not a signed-off module-level outcomes map |
| Five-level course catalogue | `esol/catalog.json` | Five levels of lesson identifiers organised around Reading (R), Writing (W), and Speaking & Listening (SL) | Identifiers alone do not prove learning quality or assessed achievement |
| Learning interface | `esol/course.js` | Learn → Practise → Review stages, guided practice, learner responses, feedback and practice assessment | Written and spoken responses are **self-reviewed**, not independently graded |
| Learner guide and portfolio | `esol/guide/index.html`, `esol/portfolio/index.html` | Learner-facing interface / learning portfolio areas | Live account flow and retained assessment evidence not yet independently verified |
| Access and learner database | `esol/database/README.md`, `esol/secure-gate.js` | Documented sign-in, learner progress and protected course access development | Documentation identifies public-enrolment, security and assessment validation gates |
| Enrolment workflow | `ESOL-TIDE-MANUAL-ENROLMENT.md` | £29.99 introductory course checkout and drafted manual approval workflow | End-to-end paid delivery not yet verified; payment alone must not release a certificate |

**Important:** Source code documents intended or implemented functionality; it does not itself prove a live learner completed or achieved an outcome. Do not upload fictional learner records or imply independent assessor approval.

## 3. Draft measurable learning outcomes and mapping (proposed for course-team review)

The following are **proposed outcomes**, not confirmed descriptions of every existing lesson. Map each one to exact lesson IDs, task prompts and a reliable assessment mechanism before submission.

| Level group | Proposed learner outcome | Learning/practice evidence to locate | Independent achievement evidence still needed |
|---|---|---|---|
| Entry 1 | Identify key information in a short everyday message. | Relevant Reading lesson, comprehension task and response | Retained marked response against a criterion and attempt ID |
| Entry 1 | Write a short message conveying essential information. | Relevant Writing lesson and submitted response | Human-scored sample or controlled rubric; feedback and dated record |
| Entry 2 | Extract details from notices and short instructions. | Reading lesson with comprehension prompts | Assessor-verified accuracy and retained decision |
| Entry 2 | Produce a short coherent everyday text. | Writing practice and submitted text | Moderated writing rubric and recorded outcome |
| Entry 3 | Identify purpose and key details in functional texts. | Reading activities with scenario prompts | Marking criteria, outcome result and moderation trail |
| Entry 3 | Explain information orally in a familiar situation. | Speaking & Listening preparation and recording | Secure stored audio, consent and qualified-assessor review |
| Level 1 | Compare information from sources to support a decision. | Reading / cross-source tasks | Assessor judgement against explicit criteria |
| Level 1 | Produce organised writing for a practical purpose. | Writing task | Analytic rubric, dated assessor feedback and audit trail |
| Level 2 | Evaluate and synthesise information from several texts. | Higher-level Reading activities | Criterion-mapped marked work with internal quality check |
| Level 2 | Communicate a structured explanation or argument. | Writing and Speaking & Listening activities | Moderated writing/audio evidence and outcome decision |

**Do not present all outcomes as achieved** just because a progress bar shows lesson completion. The current code describes practice results as non-accredited and identifies self-review for productive responses.

## 4. Assessment and evidence specification to implement

For each assessable outcome retain, with appropriate learner privacy safeguards:

1. Exact activity/lesson ID, version, level and mapped learning outcome.
2. Assessment task prompt, scoring rubric and pass/achievement criteria.
3. Learner pseudonymous identifier, dated submission and original evidence (answer, written work, or audio with suitable consent).
4. Score or judgement, marker identity/competence, feedback and attempt date.
5. Resubmission, appeals and internal moderation record where relevant.
6. Retention policy, access controls, export capability and deletion rules consistent with legal requirements.

Distinguish **participation**, **completion**, and **verified achievement** in reports and certificates. An automated quiz score does not verify unassessed productive skills.

## 5. Delivery and governance evidence checklist

| Item required by CPD Accredited | Status | Next evidence/action |
|---|---|---|
| Activity scope and title | **Draft** | Confirm one programme vs five separately assessable levels |
| Specific measurable learning outcomes | **Gap** | Check each level against actual lessons and assessment tasks |
| Course/module sequence | **Partly evidenced** | Export lesson map with unit titles, outcomes, and sequence |
| CPD learning hours | **Gap** | Time a representative route; exclude breaks, administration and advertising |
| Delivery method and platform access | **Partly evidenced** | Demonstrate working learner journey and sample access securely |
| Deliverer/assessor subject competence | **Gap** | Assemble qualifications, relevant experience and review/sign-off records (not in public repo) |
| Outcome-to-assessment mapping | **Draft** | Complete lesson-level mapping and verify learner achievement |
| Learner progress evidence | **Partly evidenced** | Test real database records and ability to export auditable reports |
| Pre-booking information | **Partly evidenced** | Verify accurate price, prerequisites, access, refund terms, support and distinction from regulated qualifications |
| Sample certificate | **Gap** | Draft clearly marked sample distinguishing *completion* from *assessed achievement*; no accreditation mark yet |
| Learner complaints and appeals | **Gap** | Adopt a documented process, response times and named contact |
| Named accountable person | **To confirm** | Identify course owner and annual-review contact |
| Accessibility, data protection and retention | **Requires verification** | Test accessibility and privacy/retention procedures |
| Evidence of independent assessment/moderation | **Gap** | Develop and trial rubric-based scoring and sampling before submission |

## 6. Suggested certificate sample wording — NOT for issue

**SAMPLE ONLY — NOT VALID AS A CERTIFICATE**

> Brainy Elephant Ltd confirms that [learner] completed the learning activities for [precisely named course and level] on [date]. This records completion only; it does not represent a regulated ESOL qualification or externally verified language proficiency.

If a verified assessment process is created, a separately approved **achievement** certificate may describe the exact learning outcomes assessed, the assessment method, and the result. **No CPD Accredited logo, accreditation reference or accredited-CPD claim may be used until awarded and approved.**

## 7. Current blockers before a full activity submission

**Priority 1:** Decide activity scope and confirm the assessor's evidence request for application APP-00445.  
**Priority 2:** Link exact lesson activities to measurable outcomes; document realistic learning time per level.  
**Priority 3:** Establish qualified assessment and moderation for writing, speaking and listening; verify retained evidence.  
**Priority 4:** Finalise learner information, complaints route, certificate wording and privacy/retention arrangements.  
**Priority 5:** Run a controlled end-to-end learner test (registration, protected access, lesson, submission, assessment, record export); use test data and do not claim a genuine learner outcome.

## 8. Separate regulated ESOL pathway (Gateway Qualifications)

On **14 December 2026**, Lucy Peoples at Gateway Qualifications replied to Brainy Elephant enquiry **#94428**. Remote tuition is possible; Gateway ESOL assessments are **paper-based and must be invigilated in person**. A provider discussion requires base location, qualifications sought, planned delivery date, approximate learner numbers and UKPRN. This is **separate from CPD Accredited** and must not be represented as an existing awarding-body approval.

## References for standards and audit

- CPD Accredited: https://cpdaccredited.co.uk/for-providers/apply
- CPD Accredited course requirements: https://cpdaccredited.co.uk/activities/courses
- CPD Accredited provider requirements: https://cpdaccredited.co.uk/become-a-provider
- Internal source code: Brainy Elephant GitHub default branch (paths above)
- Gateway Qualifications correspondence: business mailbox, reply dated 14 December 2026, enquiry #94428

**Internal status:** Evidence inventory complete, working outcomes and checklist prepared. **Not submitted**, **not approved**, **not evidence of accreditation**.

## 9. Premises decision — checked 16 December 2026

**CPD Accredited (application APP-00445):** Their published service covers self-paced online learning activities. A permanent physical classroom is not identified as a general requirement for an online CPD course. Confirm any course-specific requirements in the assessor's response. **Do not rent premises for this application without a specific requirement.**

**Gateway Qualifications (regulated ESOL Skills for Life):** Gateway's written reply to Brainy Elephant on 14 December states that ESOL assessments are paper-based and require in-person invigilation. Their qualification guidance requires a suitable assessment room, staff, secure assessment procedures, and quality assurance. An approved-centre partnership or an occasional compliant assessment venue may reduce the need for a permanent lease, but **Gateway must approve any proposed arrangement**. Do not promise learners regulated exams until this is agreed.

**Decision:** Prioritise CPD Accredited's existing application. Keep the regulated-qualification track distinct, and ask Gateway whether use of an existing approved centre's exam premises under a formal partnership is permissible before taking on premises costs.

References: https://cpdaccredited.co.uk/become-a-provider ; https://www.gatewayqualifications.org.uk/centre-support/faqs/esol-faqs/ ; Gateway email dated 14 Dec 2026, enquiry #94428.

## 10. Supporting learner documentation prepared — 16 December 2026

Two new **internal drafts** have been created to address the CPD Standards' learner-information and complaints evidence areas:

- [ESOL pre-enrolment information (draft)](ESOL-PRE-ENROLMENT-INFORMATION-DRAFT.md) — proposed course scope, learning expectations, access, pricing verification, completion and accreditation distinction, accessibility and privacy checkpoints.
- [ESOL learner complaints policy (draft)](ESOL-LEARNER-COMPLAINTS-POLICY-DRAFT.md) — proposed contact, acknowledgement and review stages, assessment reviews, records and safeguards.

**These are not yet adopted policies or learner-facing pages.** The named policy owner, operational targets, live payment details, accessibility provisions, and real service capabilities must be approved and tested before publication or submission as operational evidence. Do not claim that draft documentation alone satisfies the Standards.

## 11. Completed working pack inventory — 16 December 2026

The preparation phase is consolidated into the [submission-readiness document](CPD-SUBMISSION-READINESS-AND-QUESTIONS.md) with links and the unanswered questions for CPD Accredited. New supporting documents:

- [All 1,050 activity identifiers grouped into 105 teaching blocks](ESOL-1050-ACTIVITY-COURSE-MAP.md).
- [Assessment and moderation design, with draft writing/speaking rubrics](ESOL-ASSESSMENT-AND-QA-PROTOCOL-DRAFT.md).
- [CPD active learning hours timing protocol](ESOL-CPD-HOURS-AUDIT-TEMPLATE.md).
- [2026 CPD Standards evidence crosswalk and verification status](CPD-2026-STANDARDS-CROSSWALK.md).
- [Certificate specimen — NOT FOR ISSUE](ESOL-SAMPLE-CERTIFICATE-NOT-FOR-ISSUE.md).
- [Learner feedback, governance and material change-control template](ESOL-QA-CHANGE-AND-FEEDBACK-REGISTER-TEMPLATE.md).

**Evidence limitation:** This pack comprises an inventory of implemented code, documentation drafts and proposals. It does not falsely certify an assessor's competence, real learner achievement, platform testing, verified learning-time calculations or a granted accreditation. The protected lesson bank was not exported or independently inspected; its full content and exact outcome-to-task map remain a genuine verification dependency. The director must review the proposed policies and any external correspondence before submission.
