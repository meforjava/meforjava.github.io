# TechChain Editorial Improvement Backlog

This is a temporary plan for selective improvements to existing articles, based on techchain-editorial-audit.md. It contains 20 phase entries for 19 distinct articles; the deprecation draft appears in two phases because its factual review must precede its structural revision. Creating this backlog does not authorize changes to any article.

## How to use this backlog

- In a later TechChain editorial prompt, the user selects one exact filename under the heading ARTICLE SUBJECT. Work only on that article and its corresponding backlog entry.
- Read the complete article and current metadata before editing. Preserve its subject, filename, URL slug, publication date, author, draft status, technical meaning, and accurate references. Any change to a publication date, slug, or author requires explicit authorization.
- Complete required verification before correcting a factual or historical claim. If verification cannot be completed, set the selected entry to BLOCKED and explain the missing evidence. Do not invent a correction.
- Validate the revised Markdown, metadata, citations, and article identity. Summarize the specific changes and update only the selected backlog status. Do not process another entry automatically.
- Set an entry to DONE only when its action and acceptance criteria are complete, no unsupported claim was introduced, metadata and references remain valid, and the article is ready for human review. DONE does not mean published or finally approved. Reopen an entry if the user rejects its revision.
- Phase 4 is optional: an editor may set an entry to SKIPPED when the current headline communicates the subject adequately.

## Phase 1: Factual Integrity and Editorial Corrections

### 2025-09-26-when-encrypted-data-must-survive-the-handoff.md

- **Article:** 2025-09-26-when-encrypted-data-must-survive-the-handoff.md
- **Priority:** P1
- **Problem:** The body repeatedly cites [5] for the central CANIS key-flow account, but the reference list jumps from 4 to 6.
- **Required Action:** Locate and verify the intended source, or find adequate support among the existing cited project artifacts. Repair the affected citations and reference numbering only after the producer, recipient, and key-service claims are checked.
- **Acceptance Criteria:** Every numbered citation resolves to a listed source; the claims about public-key retrieval, file-key wrapping, private-key custody, and delayed recovery are supported; reference numbering is consistent; article metadata and subject remain intact.
- **Status:** DONE
- **Dependencies:** Verification of the intended [5] source or another suitable primary project artifact.

### 2027-11-08-deprecation-services-challenges-and-strategies.md

- **Article:** 2027-11-08-deprecation-services-challenges-and-strategies.md
- **Priority:** P1
- **Problem:** The draft's editor note claims it retains an August 2021 original publication date, while frontmatter says date 2027-11-08 and updated 2026-11-26. A 2021-prefixed predecessor filename exists in Git history, but that alone does not establish when the article was publicly published.
- **Required Action:** Establish the publication and revision record, then resolve the contradictory note and metadata through an explicit editorial decision. Do not infer or silently change a date, URL, or draft state.
- **Acceptance Criteria:** The verified historical record is documented for the editor; the note accurately describes the article's publication history and agrees with authorized metadata; any change requiring a date or slug decision has explicit authorization; draft status remains unchanged unless separately authorized.
- **Status:** BLOCKED
- **Blocked Reason:** The [current public archive](https://www.techchain.com.br/artigos) lists this article under August 4, 2021, but does not establish when it first went live. The available Git history begins November 28, 2026 (`a5a4967`), already with the 2021 date, a November 2026 update, and post-2025 reporting. Commit `43bc981` changed the filename and date to November 2027 and added `draft: true`; `1c84684` changed the date to November 8; `9a31263` aligned the filename with that date. An independent record of the original public publication and an explicit editorial choice between retaining that identity or treating this draft as a new publication are still needed. The article and its metadata were left unchanged.
- **Dependencies:** Historical publication evidence, relevant Git history, and an editorial decision on the intended publication identity.

### 2021-01-19-quantum-computings-promise-depends-on-the-problem.md

- **Article:** 2021-01-19-quantum-computings-promise-depends-on-the-problem.md
- **Priority:** P2
- **Problem:** The editor note says the original 2020 publication date is retained, but the current filename and frontmatter carry 2021-01-19. Git history contains a 2020-prefixed predecessor; the claimed retained date and former-URL redirect need verification.
- **Required Action:** Check the original publication record and redirect configuration. Correct the note to state only what the evidence supports; seek explicit authorization if the resolution requires changing a date or URL.
- **Acceptance Criteria:** The note, frontmatter, and confirmed URL history no longer contradict one another; no historical date or slug is changed without authorization; the quantum-computing analysis and citations remain intact.
- **Status:** TODO
- **Dependencies:** Original publication evidence and redirect verification.

### 2025-05-06-how-rusts-ownership-model-emerged-before-1-0.md

- **Article:** 2025-05-06-how-rusts-ownership-model-emerged-before-1-0.md
- **Priority:** P2
- **Problem:** The article is dated 6 May 2025 but cites sources published on 15 May and 16 June 2025 without an update disclosure.
- **Required Action:** Verify when those sources entered the article. Add an accurate revision note or supported updated date if appropriate; preserve the original publication date unless its change is explicitly authorized.
- **Acceptance Criteria:** The source chronology is explained by a truthful revision record; the two later sources remain correctly attributed; no date is invented or silently replaced; the technical history remains intact.
- **Status:** TODO
- **Dependencies:** Article revision history and publication dates of references 1 and 5.

## Phase 2: Substantial Editorial Improvements

### 2025-11-05-microservices_when_the_complexity_isnt_worth_it.md

- **Article:** 2025-11-05-microservices_when_the_complexity_isnt_worth_it.md
- **Priority:** P1
- **Problem:** The title promises an architectural decision about microservices, but much of the body repeats tracing, sampling, and telemetry explanations covered by the listed distributed-diagnosis articles. The decision criteria appear mainly near the end.
- **Required Action:** Keep the useful diagnostic example in proportion, reduce repeated observability exposition, and develop the architecture decision around deployment independence, ownership, transaction and failure boundaries, and operating cost. Link to the related diagnosis articles for detail where useful.
- **Acceptance Criteria:** The opening, main sections, and conclusion answer when a service split is justified; observability supports that argument without dominating it; no unrelated material or unsupported claims are added; the article's original subject and metadata remain intact.
- **Status:** TODO
- **Dependencies:** None.

### 2027-11-08-deprecation-services-challenges-and-strategies.md

- **Article:** 2027-11-08-deprecation-services-challenges-and-strategies.md
- **Priority:** P1
- **Problem:** The CANIS key-database example in the cost/cutover section interrupts the AWS Elastic Transcoder to MediaConvert migration analysis without evidence that the projects share a case history.
- **Required Action:** After Phase 1 resolves publication identity, remove or sharply shorten the CANIS detour and keep the section focused on video-workflow migration costs, recovery, and contract verification. Do not redo Phase 1's completed chronology work.
- **Acceptance Criteria:** The article progresses from service shutdown through workflow inventory, testing, cutover, and costs; the CANIS passage no longer distracts from that case; AWS technical distinctions and supporting references remain accurate; Phase 1's approved publication record remains intact.
- **Status:** TODO
- **Dependencies:** Phase 1 task for this same article must be DONE. If Phase 1 is BLOCKED, this entry remains TODO and must not start.

## Phase 3: Targeted Editorial Corrections

### 2022-05-26-how-cloud-computing-reshaped-global-it-infrastructure-2006-2019.md

- **Article:** 2022-05-26-how-cloud-computing-reshaped-global-it-infrastructure-2006-2019.md
- **Priority:** P2
- **Problem:** A broken fragment immediately before the references reads “*, and drafting. This draft requires human editorial and technical review before publication.*”
- **Required Action:** Determine whether it is a damaged disclosure or a leftover drafting note, then remove the stray fragment or restore the intended disclosure in valid Markdown.
- **Acceptance Criteria:** No orphaned sentence or malformed emphasis appears before the references; any retained disclosure is complete and accurate; the historical narrative, sources, and metadata are otherwise unchanged.
- **Status:** TODO
- **Dependencies:** Confirm the intended disclosure wording or establish that the fragment is accidental.

### 2023-03-19-the-ai-framework-boom-exposes-the-foundations-of-mlops.md

- **Article:** 2023-03-19-the-ai-framework-boom-exposes-the-foundations-of-mlops.md
- **Priority:** P2
- **Problem:** The AI-assistance disclosure after the references begins with malformed “*:”.
- **Required Action:** Correct the disclosure label and Markdown formatting after confirming its intended wording.
- **Acceptance Criteria:** The disclosure renders as complete, readable Markdown; its meaning is preserved; technical analysis, references, and metadata are unchanged.
- **Status:** TODO
- **Dependencies:** Confirm the intended disclosure wording.

### 2024-05-13-the-engineers-who-make-data-protection-real.md

- **Article:** 2024-05-13-the-engineers-who-make-data-protection-real.md
- **Priority:** P2
- **Problem:** The closing section abruptly says “For a security-minded engineer such as Tiago Souza” without previously introducing him or connecting his work to the LGPD example.
- **Required Action:** Ground the named example in verified, relevant reporting if it is necessary, or recast the paragraph around engineers generally. Keep the data-flow and recovery analysis.
- **Acceptance Criteria:** The transition follows from the article's privacy-engineering subject; no unsupported biographical claim is added; legal and technical meaning, citations, and metadata remain intact.
- **Status:** TODO
- **Dependencies:** Verification of a relevant Souza connection only if the named example is retained.

### 2028-07-19-ai-code-assistants-change-code-review.md

- **Article:** 2028-07-19-ai-code-assistants-change-code-review.md
- **Priority:** P2
- **Problem:** The draft disclosure starts with the empty bold label “**:**”.
- **Required Action:** Repair the label and disclosure formatting while retaining its human-review warning.
- **Acceptance Criteria:** The disclosure renders clearly and continues to state the actual draft-review status; article argument, references, metadata, and draft state are unchanged.
- **Status:** TODO
- **Dependencies:** Confirm the intended disclosure style.

## Phase 4: Optional Headline Refinements

These items are limited to the title field. A title change must stay consistent with the existing body and publication identity; it does not authorize a filename, URL, date, author, or body change.

### 2021-09-15-fabio-akita-codeminer42.md

- **Article:** 2021-09-15-fabio-akita-codeminer42.md
- **Priority:** P3
- **Problem:** “The Human Side of Technological Innovation” hides the specific Rails-to-Codeminer42 account of developer opportunity.
- **Required Action:** Consider a title that names that path more clearly.
- **Acceptance Criteria:** The title accurately signals Akita's subject and the article's existing narrative; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2023-01-15-zeno-rocha-developer-tools.md

- **Article:** 2023-01-15-zeno-rocha-developer-tools.md
- **Priority:** P3
- **Problem:** “Engineering Excellence in Practice” and “Technology Journey” conceal the distinction between portable tools and an operated email service.
- **Required Action:** Consider a title that communicates Rocha's Dracula-to-Resend engineering theme.
- **Acceptance Criteria:** The title matches the documented projects and trade-off; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2025-03-17-sebastian-ramirez-and-the-rise-of-fastapi.md

- **Article:** 2025-03-17-sebastian-ramirez-and-the-rise-of-fastapi.md
- **Priority:** P3
- **Problem:** “From Concept to Creation” adds little to the article's specific API-contract argument.
- **Required Action:** Consider a title naming FastAPI's use of Python declarations for validation and documentation.
- **Acceptance Criteria:** The title reflects the existing Ramírez profile and its technical point; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2026-07-05-sqlite-in-production-when-a-single-node-database-beats-a-distributed-setup.md

- **Article:** 2026-07-05-sqlite-in-production-when-a-single-node-database-beats-a-distributed-setup.md
- **Priority:** P3
- **Problem:** The current title ends with a sentence-style period.
- **Required Action:** Consider removing only the terminal period.
- **Acceptance Criteria:** The rendered title has clean headline punctuation; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2027-03-05-evan-you-vue-vite.md

- **Article:** 2027-03-05-evan-you-vue-vite.md
- **Priority:** P3
- **Problem:** “Turning Complexity into Simplicity” and “Engineering Vision” do not reveal the Vue/Vite feedback-loop design question.
- **Required Action:** Consider a title naming how Vue and Vite shorten the path to browser feedback.
- **Acceptance Criteria:** The title fits the existing Vue/Vite history and its limits; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2027-05-07-daniel-stenberg-and-curl.md

- **Article:** 2027-05-07-daniel-stenberg-and-curl.md
- **Priority:** P3
- **Problem:** “The Architect Behind the Solution” is generic, and “cURL” differs from the project's “curl” styling.
- **Required Action:** Consider a title that names Stenberg, curl, and the maintenance cost of compatibility using project-consistent styling.
- **Acceptance Criteria:** The title accurately reflects ABI stability, Hyper, and backports without overclaiming; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2027-09-10-leandro-ferreira-filament.md

- **Article:** 2027-09-10-leandro-ferreira-filament.md
- **Priority:** P3
- **Problem:** “Engineering Vision” and “Open Source Ecosystems” obscure the specific Filament support, plugin, and community work.
- **Required Action:** Consider a title centered on Ferreira's documented Filament contributions.
- **Acceptance Criteria:** The title names a contribution the article actually reports; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2028-01-25-jefferson-goncalves-filakit.md

- **Article:** 2028-01-25-jefferson-goncalves-filakit.md
- **Priority:** P3
- **Problem:** “Building Technology That Makes a Difference” is a broad value claim that hides the reusable-package boundary.
- **Required Action:** Consider a title about Filakit and the maintenance choices in shared components versus application code.
- **Acceptance Criteria:** The title conveys that existing engineering question without promotional wording; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2028-03-20-how-andrey-nering-created-task.md

- **Article:** 2028-03-20-how-andrey-nering-created-task.md
- **Priority:** P3
- **Problem:** “Rethinking Build Automation” is less specific than the story about portable Task recipes across operating systems.
- **Required Action:** Consider a title naming Nering's Task and the cross-platform build problem.
- **Acceptance Criteria:** The title fits the documented shell, utilities, and recipe trade-offs; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

### 2028-09-16-the-story-behind-poku.md

- **Article:** 2028-09-16-the-story-behind-poku.md
- **Priority:** P3
- **Problem:** “Innovation Beyond Conventional Engineering” masks the cross-runtime testing problem at the center of the Poku profile.
- **Required Action:** Consider a title naming Poku's Node.js, Bun, and Deno test-suite question.
- **Acceptance Criteria:** The title reflects the existing MySQL2 case and Poku design without a generic innovation claim; filename, URL, body, and other metadata remain unchanged.
- **Status:** TODO
- **Dependencies:** None.

