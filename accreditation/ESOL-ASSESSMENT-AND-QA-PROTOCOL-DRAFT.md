# Brainy Elephant ESOL — assessment, moderation and quality assurance

**Internal implementation specification — DRAFT, 16 December 2026**  
**Not a current accredited assessment scheme.**

## Governing distinction

The platform currently supports Learn → Practise → Review activities, local draft storage, progress syncing, and practice-test reporting. In `esol/course.js`, written and spoken responses are explicitly **self-reviewed**, recordings are not stored as verified evidence, and practice reports do not constitute certificates or accredited assessments. Completion records cannot substitute for achievement records.

The following is the **required design** before Brainy Elephant asserts independently verified attainment, rather than a description of an existing grading service.

## Evidence model

| Field | Requirement |
|---|---|
| Assessment ID and version | Immutable identifier for the task and criteria version |
| Learner ID | Pseudonymous ID controlled by access permissions |
| Level, strand, outcome ID | Match approved course map |
| Attempt | Timestamp, outcome, task version, status |
| Learner evidence | Original submitted response, text, quiz attempt or consented audio as appropriate |
| Criterion results | Each criterion score, achievement threshold and explanation |
| Marker/moderator | Named competent person or verified authorised process and recorded date |
| Feedback | Actionable guidance linked to criteria and learner response |
| Review trail | Resubmissions, changes, moderation decisions, appeals, audit log |
| Access and retention | Record must be exportable privately; access control and published retention schedule |

## Proposed assessment types

**Reading:** Written comprehension of authentic, level-appropriate notices, instructions and passages. Automatically scored answers may be usable only if question bank, answer key, ambiguity and accessibility are tested.

**Writing:** Original learner text retained for **human marking** (or a separately demonstrated equivalent verified process) using a published rubric. Learners should receive useful feedback and a chance to improve work.

**Listening:** Explicit audio source, transcript for assessor reference, checked comprehension, and suitable reasonable adjustments. Do not assume text-only tasks establish listening achievement.

**Speaking:** Learner oral performance, with recording only after consent and lawful processing arrangements, or a documented live assessed alternative. Notes and self-ticking do not by themselves establish speaking proficiency.

## Draft analytical rubric — writing (five criteria, each 0–3)

| Criterion | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Task fulfilment | Not addressed | Partly addresses | Mostly addresses | Fully addresses |
| Meaning and clarity | Unclear | Some meaning | Generally clear | Clear throughout |
| Organisation | No structure | Limited | Mostly logical | Consistently appropriate |
| Grammar and vocabulary | Prevent understanding | Frequent serious errors | Mostly supports meaning | Suitable and accurate for level |
| Audience and purpose | Not suited | Limited awareness | Usually appropriate | Consistently appropriate |

**Draft only:** Maximum 15. **No pass mark is set** until the tasks and level requirements are reviewed. Higher-level descriptors require level-specific calibration; the simple 0–3 draft is not an awarding-body rubric.

## Draft oral assessment rubric (each 0–3)

- Understands interlocutor and responds appropriately.
- Conveys intended message clearly.
- Uses suitable vocabulary and forms for the task.
- Maintains interaction / repair strategies appropriate to level.
- Speech intelligibility appropriate to communication task.

Use a separate listening comprehension record. Do not infer listening attainment from speaking performance alone.

## Moderation protocol to approve

1. Document subject competence of each assessor and moderator privately.
2. Calibrate with sample anonymised responses at each level and agree descriptors.
3. Double-mark an initial sample of learner work and investigate disagreement.
4. Record feedback and second-review decision without overwriting originals.
5. Review accessibility, adjustments, fairness and bias, and keep complaints/appeals separate.
6. Audit any machine-scored items after updates. Reassess on any material rubric change.
7. Produce a restricted, exportable learner achievement record, distinguished from activity completion.

## Test plan and stop conditions

- Create two test learner accounts; attempt cross-account access. **Stop** if private data can be read across accounts.
- Confirm unpaid test account cannot retrieve protected lessons; entitled account can only access authorised material.
- Submit a controlled reading quiz, written response and speaking practice; verify correct data retention and any permitted download.
- Confirm that **self-reviewed tasks remain labelled practice**, that no certificate claims verified attainment, and that completion does not set achievement.
- Run assessor workflow, review and export with test data only.
- Confirm recording consent, handling, erasure, retention and reasonable adjustment alternative.
- Confirm accuracy of student-facing wording and complaints route before public release.

## Acceptance criteria before accreditor submission as operational evidence

- [ ] A sample outcome has a precise mapped assessment and verifiable result.
- [ ] A qualified assessor and review procedure are documented.
- [ ] Records survive sign-in/out and are exportable without exposing others.
- [ ] Written and spoken attainment is not based solely on self-review.
- [ ] Accessibility and privacy checks are passed and documented.
- [ ] Learners are told whether a record states **completion** or **verified achievement**.

**Until all are met, only existing practice functionality and draft policy can be evidenced.**
