# MathsApp Product Requirements Document

## 1. Document purpose

This document defines the full product requirements for MathsApp as a best-in-class maths learning experience for children. It is intended to be the planning source for design, engineering, curriculum, analytics, QA, and go-to-market work.

This is not a lightweight feature wish list. It is a detailed product blueprint covering:

- what product to build
- who it serves
- why it should exist
- how each major screen should work
- how users should move through the app
- what success looks like
- what is required for a safe and delightful first app experience for a child

## 2. Product vision

MathsApp should become a child's favorite daily maths companion: playful enough to feel welcoming, smart enough to adapt to the child, clear enough to teach concepts instead of only testing them, and trustworthy enough for parents and teachers to depend on.

## 3. Product ambition

MathsApp should aim to combine the strongest qualities seen across successful maths products:

- **Photomath**: step-by-step explanation clarity
- **SplashLearn**: curriculum breadth and polished child-friendly progression
- **Prodigy**: motivation through progression, goals, and identity
- **Todo Math / Monster Math**: early-years friendliness and delight
- **Khan Academy Kids / IXL Math**: structured learning journeys, reporting, and trust

MathsApp should not only match market expectations. It should exceed them for first-time child users by delivering:

- low-friction onboarding
- warm and non-judgmental feedback
- teaching-led practice
- highly visible progress
- strong adult visibility
- excellent accessibility
- safe, privacy-first child experiences

## 4. Problem statement

The current concept is too narrow. It describes only four-operation drill practice with varying complexity. That is useful as a seed, but it is not sufficient for a standout product because it lacks:

- a full learning journey
- pedagogy and explanations
- adaptive progression
- meaningful motivation systems
- broader curriculum coverage
- multi-user workflows
- reporting for adults
- clear screen architecture
- retention loops
- accessibility and safety guidance
- product differentiation

## 5. Target users

### 5.1 Primary child users

1. **Early learner (ages ~4-6)**
   - beginning number sense
   - limited reading ability
   - needs audio, visuals, and short sessions

2. **Primary learner (ages ~6-9)**
   - learns addition, subtraction, multiplication, division
   - benefits from goals, rewards, and simple explanations

3. **Growing learner (ages ~9-12)**
   - needs fluency plus concept understanding
   - can handle more strategy, challenge, and progress tracking

### 5.2 Secondary users

1. **Parent / caregiver**
   - wants a safe app
   - wants visible progress and skill gaps
   - wants manageable setup and reminders

2. **Teacher / tutor**
   - wants class or group visibility
   - wants assignments and progress snapshots
   - wants low-friction setup

3. **School / program administrator**
   - wants onboarding, rostering, and adoption visibility

## 6. Core product principles

1. **Child-first**
   - every flow must reduce confusion, shame, and friction

2. **Teach, do not only test**
   - every failure state should help a child recover

3. **Visible progress**
   - the child should always know what to do next and why it matters

4. **Adaptive challenge**
   - content difficulty should respond to mastery, confidence, pace, and repeated misconceptions

5. **Delight without overload**
   - rewarding, colorful, and playful, but never chaotic

6. **Adult trust**
   - parents and teachers need transparency, controls, and meaningful reporting

7. **Inclusive by default**
   - accessibility, neurodiversity, and multilingual support are core requirements

8. **Privacy and safety first**
   - especially because this may be a child's first app

## 7. Benchmark review

### 7.1 Photomath patterns worth learning from

Strengths:

- clear breakdowns
- guided learning through steps
- explanation as a core product value

Implication for MathsApp:

- MathsApp needs hints, worked examples, and "show me how" support in practice and review flows

### 7.2 SplashLearn patterns worth learning from

Strengths:

- curriculum breadth
- age-appropriate progression
- strong visual polish
- broad practice content

Implication for MathsApp:

- MathsApp needs structured strands, topic maps, and practice beyond basic operations

### 7.3 Prodigy patterns worth learning from

Strengths:

- identity and progression
- motivation through game loops
- repeated return behavior

Implication for MathsApp:

- MathsApp needs stronger retention systems such as avatars, streaks, goals, earned rewards, and progression arcs

### 7.4 Todo Math / Monster Math patterns worth learning from

Strengths:

- friendly onboarding for young learners
- large tap targets
- strong visual guidance
- gentle pacing

Implication for MathsApp:

- MathsApp must support pre-readers and younger children with voice support, touch-friendly interactions, and reduced cognitive load

### 7.5 Khan Academy Kids / IXL Math patterns worth learning from

Strengths:

- trusted learning paths
- mastery framing
- adult trust and reporting
- structured practice and curriculum alignment

Implication for MathsApp:

- MathsApp needs dashboards, reports, assignments, and mastery views for adults and older learners

## 8. Gap analysis versus the current concept

### 8.1 Learning design gaps

Missing today:

- curriculum map
- concept sequencing
- mastery model
- intervention logic
- explanation system
- remediation loop
- spaced revision

### 8.2 Engagement and retention gaps

Missing today:

- onboarding motivation
- avatar or identity
- daily goals
- streaks
- quests or missions
- celebrations
- collections / badges / unlockables

### 8.3 UX and screen flow gaps

Missing today:

- full information architecture
- dashboard
- profile selection
- onboarding
- results and review flows
- progress views
- adult portals

### 8.4 Teaching and explanation gaps

Missing today:

- hints
- scaffolded help
- worked examples
- concept mini-lessons
- explain-why feedback
- misconception-specific responses

### 8.5 Parent, teacher, and school gaps

Missing today:

- child account setup flows
- adult controls
- assignment workflows
- reports
- class/group management
- notifications and summaries

### 8.6 Content breadth gaps

Missing today:

- number sense
- counting
- place value
- word problems
- patterns
- fractions
- geometry basics
- measurement
- time
- money
- mental math strategies

### 8.7 Safety and accessibility gaps

Missing today:

- child-safe guardrails
- privacy guidance
- dyslexia-friendly support
- reduced motion options
- audio support
- multilingual support
- input alternatives

## 9. Product goals

### 9.1 User goals

Children should be able to:

- enjoy maths practice
- understand mistakes
- build confidence
- see progress
- return willingly

Adults should be able to:

- understand what the child is learning
- see strengths and struggles
- guide or assign next steps
- trust the app

### 9.2 Business / product goals

MathsApp should achieve:

- strong day-1, day-7, and day-30 retention
- repeat weekly engagement
- measurable learning growth
- trust-driven word-of-mouth adoption
- platform readiness across iOS, Android, tablets, and web

## 10. Non-goals for v1

These may be intentionally deferred from the first production release:

- full live multiplayer gameplay
- marketplace or UGC content creation
- advanced synchronous classroom instruction
- handwriting recognition as a launch blocker
- full camera-based solver experiences

## 11. Success metrics

### 11.1 Child experience metrics

- onboarding completion rate
- first-session completion rate
- daily active learners
- weekly returning learners
- average session length by age band
- mastery gain per week
- hint usage rate
- frustration indicators:
  - repeated wrong answers
  - session abandonment after failure
  - drop-off after a specific skill

### 11.2 Adult experience metrics

- parent setup completion
- teacher class creation completion
- weekly report open rate
- assignment completion rate

### 11.3 Learning quality metrics

- skill mastery improvements over time
- remediation success rate after mistakes
- revisit success rate for previously weak skills

## 12. Platform scope

MathsApp must support:

- iOS phone
- Android phone
- iPad / Android tablets
- responsive web

Platform expectations:

- consistent account and progress sync
- offline-tolerant practice where feasible
- touch-first design
- keyboard compatibility for web accessibility

## 13. Roles and permissions

### 13.1 Child

Can:

- play lessons and practice
- view rewards, progress, and goals
- choose cosmetic identity items

Cannot without adult gate:

- change account ownership
- access billing
- access external links
- chat with unknown users

### 13.2 Parent / caregiver

Can:

- create and manage child profiles
- set goals, time rules, and notifications
- view reports
- approve optional social features

### 13.3 Teacher

Can:

- create classes or groups
- assign skills
- view reports across learners

### 13.4 Admin / support

Can:

- manage content, curriculum settings, analytics controls, and moderation workflows

## 14. Full feature requirements

### 14.1 Account and profile system

Required:

- single adult account with multiple child profiles
- child-first sign-in option through avatar/profile picker
- teacher account type
- school/classroom setup path
- guest trial with limited persistence

Profile data must include:

- name or nickname
- age / grade band
- avatar
- learning goals
- preferred voice / language
- accessibility settings

### 14.2 Onboarding and setup

Required onboarding capabilities:

- choose role: child with parent, parent, teacher
- create or join account
- create child profile
- select age / grade / skill starting point
- optional quick diagnostic
- choose daily goal
- set parent permissions and notifications

Design requirements:

- minimal text for young children
- audio-assisted onboarding
- progress indicator
- no more than one core decision per screen

### 14.3 Curriculum and content architecture

MathsApp must support content across:

- counting and quantity
- number recognition
- comparison and ordering
- addition
- subtraction
- multiplication
- division
- place value
- missing number logic
- fact fluency
- word problems
- patterns and sequences
- fractions basics
- geometry basics
- measurement
- time
- money
- multi-step reasoning

Each skill node should define:

- objective
- prerequisite skills
- examples
- misconception patterns
- hint ladder
- mastery threshold
- retry rules

### 14.4 Adaptive progression engine

Required behavior:

- initial placement by age band, adult selection, or diagnostic
- dynamic difficulty adjustment within sessions
- skill mastery estimates based on correctness, speed, and assistance
- misconception tagging
- automatic remediation recommendations
- spaced review scheduling
- "too easy" and "too hard" detection

Must prevent:

- long repetition without visible progress
- premature difficulty jumps
- punishment loops after mistakes

### 14.5 Practice modes

Required modes:

1. **Learning path**
   - recommended next activity

2. **Skill practice**
   - focused topic drill

3. **Challenge mode**
   - timed or streak-based practice

4. **Review mode**
   - weak-skill refresh

5. **Word problem mode**
   - applied reasoning

6. **Teacher / parent assigned mode**
   - prescribed activities

### 14.6 Teaching and explanation system

MathsApp must teach in-session using:

- pre-question examples
- hint ladders from light to explicit help
- visual manipulatives where appropriate
- step-by-step breakdowns
- answer explanations after mistakes
- strategy suggestions
- error-specific guidance

Example hint ladder:

1. gentle nudge
2. highlight relevant part of the question
3. show visual aid
4. provide partial step
5. show full worked example

### 14.7 Rewards and motivation

Required:

- streaks
- stars / points / coins
- skill completion celebrations
- daily goals
- weekly quests
- progress map or journey
- cosmetic unlocks

Should avoid:

- manipulative pressure
- shame messaging for broken streaks
- overly noisy rewards that distract from learning

### 14.8 Dashboard and home

The child home dashboard must show:

- greeting
- current avatar/profile
- daily goal progress
- streak state
- recommended next activity
- continue button
- weak-skill review prompt
- rewards / unlocks
- recent achievements

The parent dashboard must show:

- each child profile
- time spent
- skills practiced
- strengths and needs
- recommended support actions
- assignment or goal settings

The teacher dashboard must show:

- class overview
- completion rates
- skill mastery heatmap
- learners needing help

### 14.9 Results and review

After every session, the app must display:

- score or progress summary
- what improved
- mistakes worth reviewing
- suggested next action
- earned rewards
- encouragement copy

The review flow must allow:

- retry similar questions
- see worked explanations
- save to mistake journal

### 14.10 Mistake journal

Differentiating feature:

- store questions or concepts the child struggled with
- categorize by skill and misconception
- provide "practice this again later"
- allow adult visibility
- show trend improvements over time

### 14.11 Explain-my-answer flow

Differentiating feature:

- after answering, child can choose or record how they solved it
- system maps strategy choice
- helps identify misconception or strong mental model
- useful for teacher insight and adaptive recommendations

### 14.12 Emotion-aware session tuning

Differentiating feature for careful implementation:

- infer frustration from repeated errors, hesitations, exits, and hint usage
- reduce difficulty or increase support when frustration rises
- offer a short confidence rebuild activity
- never label the child negatively

### 14.13 Low-bandwidth classroom mode

Differentiating feature:

- cache assignments locally
- reduce animation and media payload
- support intermittent connectivity
- sync results later

### 14.14 Misconception-targeted practice generation

Differentiating feature:

- build practice sets specifically for identified mistake patterns
- examples:
  - place-value confusion
  - subtraction borrowing errors
  - multiplication fact confusions
  - operation selection errors in word problems

### 14.15 Parent workflows

Required parent capabilities:

- create and edit child profiles
- define daily or weekly goals
- assign practice
- set reminders
- view progress snapshots
- compare current vs prior period
- receive actionable tips

### 14.16 Teacher workflows

Required teacher capabilities:

- create class
- import or add learners
- assign curriculum strands or skills
- review completion and mastery
- identify common misconceptions across class
- export or share summaries if needed

### 14.17 Notifications and reminders

Required:

- reminder settings by role
- encouraging completion nudges
- weekly progress summaries to adults
- assignment reminders

Constraints:

- no manipulative urgency
- child notifications must be adult-controlled

### 14.18 Accessibility

Must support:

- screen reader compatibility
- keyboard navigation on web
- large tap targets
- dyslexia-friendly font options or readable alternatives
- adjustable text size
- reduced motion
- high contrast
- audio narration
- captions for audio
- color-independent meaning

### 14.19 Privacy and child safety

Must include:

- privacy-first data collection
- clear parental consent model where required
- no unsafe external messaging
- no open chat
- secure role separation
- safe name/avatar moderation
- minimal personally identifying information

### 14.20 Analytics and experimentation

Must track:

- onboarding steps
- skill attempts
- hint usage
- retry usage
- session completions
- mastery changes
- reward engagement
- parent / teacher dashboard usage

Must avoid:

- collecting unnecessary child-sensitive data

## 15. Detailed information architecture

Top-level product areas:

1. role entry / profile selection
2. onboarding and setup
3. child home
4. learning path
5. practice session
6. results and review
7. rewards / profile
8. progress
9. parent dashboard
10. teacher dashboard
11. settings and safety

## 16. Detailed screen requirements

### 16.1 Launch / welcome screen

Purpose:

- first impression
- choose path into product

Must include:

- friendly branding
- primary CTA: get started
- secondary CTA: sign in
- role hints for parent / teacher

Actions:

- start onboarding
- sign in

### 16.2 Role selection screen

Purpose:

- determine setup path

Options:

- I am a parent/caregiver
- I am a teacher
- I am helping a child start

Actions:

- choose role
- continue
- back

### 16.3 Child profile creation screen

Must include:

- nickname field
- age or grade selector
- avatar selection
- learning preference options
- accessibility shortcut

Actions:

- create profile
- preview avatar
- enable narration

### 16.4 Diagnostic / level selection screen

Purpose:

- set starting difficulty

Choices:

- quick check
- start at chosen grade
- start with basics

Actions:

- begin diagnostic
- skip with adult confirmation

### 16.5 Goal setting screen

Must include:

- daily questions goal or minutes goal
- days per week target
- reward framing

Actions:

- set goal
- accept recommended goal

### 16.6 Child home dashboard

Must include:

- profile and avatar
- greeting
- progress bar for daily goal
- streak card
- continue learning path button
- weak-skill review card
- rewards summary
- recent achievement strip
- navigation tabs

Primary actions:

- continue recommended activity
- start practice by topic
- view rewards
- open progress

### 16.7 Topic map / learning path screen

Must include:

- curriculum strands
- nodes or lessons
- lock / unlock state
- mastery indicators
- recommended next node

Actions:

- open node
- view skill details
- review completed nodes

### 16.8 Practice session screen

Must include:

- clear question area
- answer input
- optional visuals/manipulatives
- hint button
- progress within session
- pause
- audio prompt option

Actions:

- answer
- request hint
- hear question
- skip if rules allow
- pause

States:

- neutral ready state
- correct answer state
- incorrect answer state
- hint-revealed state
- end-of-session transition

### 16.9 Hint / explanation panel

Must include:

- short hint text
- optional animation or visual aid
- next hint step
- worked-example reveal at final stage

Actions:

- next hint
- return to question

### 16.10 Session pause screen

Must include:

- resume
- restart if allowed
- quit with confirmation

### 16.11 Results screen

Must include:

- completed session summary
- score or mastery progress
- questions completed
- reward summary
- encouraging message
- next recommended action

Actions:

- review mistakes
- continue to next activity
- go home

### 16.12 Mistake review screen

Must include:

- mistaken questions
- correct answer explanations
- retry button
- save to mistake journal

### 16.13 Progress screen

Child version must include:

- streaks
- mastered skills
- improving skills
- journey map progress
- earned badges

Adult version must include:

- skill breakdown
- trend chart
- strengths
- needs support
- time spent
- recommendations

### 16.14 Rewards / avatar screen

Must include:

- earned currency
- unlockable items
- avatar preview
- badge collection

Actions:

- equip item
- preview item

### 16.15 Parent dashboard

Must include:

- child switcher
- weekly summary
- skill map
- recent struggles
- recommendations
- settings
- assignment tools

### 16.16 Teacher dashboard

Must include:

- class selector
- assignment summary
- completion rates
- student mastery heatmap
- flagged students
- common misconception summary

### 16.17 Settings screen

Must include:

- audio settings
- language settings
- accessibility
- notifications
- privacy options
- adult gate

## 17. Core user flows

### 17.1 First-time family flow

1. open app
2. choose parent/caregiver setup
3. create adult account
4. create child profile
5. choose age/grade
6. configure narration/accessibility if needed
7. complete diagnostic or select starting point
8. set goal
9. land on child dashboard
10. start first recommended session
11. see results and celebration
12. parent views initial summary

### 17.2 Returning child flow

1. open app
2. select profile
3. land on child dashboard
4. tap continue
5. complete session
6. review mistakes if needed
7. collect rewards
8. return home with next step visible

### 17.3 Struggle recovery flow

1. child misses several answers
2. app detects likely frustration
3. app offers hint ladder and simpler scaffold
4. app may switch to confidence-building questions
5. results page suggests review or mini-lesson
6. weak skill added to review queue and mistake journal

### 17.4 Parent review flow

1. parent opens dashboard
2. selects child
3. reviews weekly summary
4. inspects skills needing support
5. assigns targeted practice or accepts recommendation
6. sets reminder or goal update

### 17.5 Teacher assignment flow

1. teacher creates class
2. adds learners
3. assigns topic or skill
4. learners complete work
5. teacher views completion and mastery
6. teacher identifies common errors
7. teacher reassigns remediation

## 18. Content design requirements

Each question item should support structured metadata:

- skill ID
- grade band
- difficulty
- question type
- answer type
- supported modalities
- misconception tags
- hint steps
- explanation copy
- localization keys

Content formats should include:

- multiple choice
- fill-in answer
- drag-and-drop
- tap counting
- sequence building
- visual matching
- word problem cards

## 19. Pedagogical requirements

MathsApp must:

- balance procedural fluency and conceptual understanding
- provide immediate explanatory feedback
- use age-appropriate scaffolds
- revisit weak skills over time
- support confidence building after mistakes
- distinguish careless error from concept gap where possible

## 20. Tone and copy requirements

The app voice must be:

- warm
- encouraging
- playful
- simple
- never shaming

Avoid:

- "wrong again"
- "you failed"
- guilt-heavy streak copy

Prefer:

- "Let's try that another way"
- "Here's a hint"
- "You are getting closer"
- "Nice effort"

## 21. Visual and interaction requirements

The design system should support:

- large touch targets
- low reading burden
- clear hierarchy
- limited per-screen complexity
- strong contrast
- delightful but controlled animation
- recognizable reward states

For early learners:

- use more icons, audio, and visuals
- reduce required reading

For older learners:

- allow denser progress details and strategy tips

## 22. Performance requirements

The product should:

- load key screens quickly on mobile networks
- keep interactions responsive
- support offline-friendly practice caching where possible
- minimize blocking transitions between questions

## 23. Error handling requirements

The app must gracefully handle:

- loss of connectivity
- sync delays
- interrupted sessions
- invalid login attempts
- content load failures

Expected behavior:

- preserve child progress when possible
- offer clear retry actions
- avoid technical jargon in child-facing errors

## 24. Roadmap and prioritization

### 24.1 Highest-priority gaps to solve first

1. adaptive progression
2. strong child home dashboard
3. hints and explanations
4. results and review flows
5. adult reporting
6. broader curriculum beyond four operations
7. multi-profile support

### 24.2 Phase 1: core lovable product

Must deliver:

- onboarding
- child profiles
- dashboard
- addition/subtraction/multiplication/division foundations
- adaptive practice basics
- hint ladder
- results/review
- streaks/goals
- parent summary

### 24.3 Phase 2: retention and curriculum expansion

Should deliver:

- more strands
- deeper progress views
- rewards economy
- assignments
- spaced review engine
- richer explanations
- teacher workflows

### 24.4 Phase 3: differentiation

May deliver:

- mistake journal
- explain-my-answer
- emotion-aware tuning
- misconception-targeted generation
- low-bandwidth classroom mode

## 25. Acceptance criteria for the product direction

The product requirements will be considered adequately represented when:

- a design team can derive wireframes directly from this document
- engineering can identify major services, states, and flows
- curriculum can map topic coverage and metadata
- QA can derive scenario-based test plans
- stakeholders can understand what is missing from the original concept and what should be built first

## 26. Immediate implementation guidance

The first implementation wave should prioritize:

1. account roles and child profiles
2. onboarding and diagnostic
3. child dashboard
4. learning path structure
5. practice session framework
6. hint and explanation architecture
7. results and mistake review
8. parent summary dashboard

## 27. Summary

MathsApp should not be built as a simple four-operations drill app. It should be built as a complete, safe, and delightful maths learning ecosystem for children, supported by strong pedagogy, adaptive progression, motivating progress loops, and trusted adult oversight.

If implemented well, this product can be:

- a child's first favorite learning app
- a parent's trusted maths companion
- a teacher's targeted practice tool
- a differentiated product in a crowded market
