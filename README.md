# MathsApp

Maths App for kids to learn and compete with themselves on addition, subtraction, multiplication, and division with different complexity levels such as 1-digit addition and addition with carry-over. The app should support Android, iOS, tablets, and the web.

## Gap identification review

This repository currently only contains a high-level product description, so the gap analysis below compares the stated concept with the feature patterns commonly seen in commercially successful maths apps on the App Store and Play Store.

### Benchmark apps reviewed

The comparison is based on the feature sets and market positioning typically associated with well-known, commercially successful maths apps:

- **Photomath** – instant problem solving, step-by-step explanations, camera-first workflow
- **SplashLearn** – curriculum-aligned math practice, strong game loops, parent/teacher reporting
- **Prodigy Math** – RPG-style progression, rewards, adaptive difficulty, classroom/parent dashboards
- **Todo Math / Monster Math** – younger-child UX, fast session-based practice, engaging animations and rewards
- **Khan Academy Kids / IXL Math** – structured learning paths, broad content coverage, progress tracking

### Current app concept

The current MathsApp concept explicitly covers:

- Core operations: addition, subtraction, multiplication, division
- Multiple difficulty levels
- Solo practice / self-competition
- Multi-platform intent: mobile, tablet, web

### Missing features and functionality

Compared with successful apps, the following capabilities are currently missing or not yet defined:

#### 1. Learning design

- Age/grade-based learning paths
- Curriculum mapping by country/board/standard
- Skill trees that unlock topics progressively
- Adaptive difficulty based on learner accuracy and speed
- Mixed practice, revision, and spaced repetition
- Diagnostic assessment to place a learner at the correct level

#### 2. Engagement and retention

- Reward loops (coins, stars, badges, streaks, unlockables)
- Avatar/customisation systems
- Daily challenges and weekly goals
- Quest/adventure structure instead of only drill sessions
- Celebratory animations, encouraging audio, and positive feedback loops
- Seasonal events and limited-time challenge content

#### 3. User experience and screen flow

- Onboarding for parent/child/teacher personas
- Profile creation for multiple children on one device
- Home dashboard showing progress, goals, and recommended next activity
- Clear “learn”, “practice”, “challenge”, and “review mistakes” entry points
- End-of-session summary screens with actionable feedback
- Accessible UX for early readers (icon-led navigation, audio prompts, low-text flows)
- Tablet-optimised and web-responsive layouts

#### 4. Teaching and explanation

- Step-by-step hints and worked examples
- Visual models (number lines, counters, arrays, place value blocks)
- Error-aware feedback that explains *why* an answer is wrong
- Optional “show me how” mode before timed practice
- Concept videos / mini-lessons between exercises

#### 5. Safety, family, and school features

- Parent dashboard with progress, strengths, and weak areas
- Teacher/classroom mode with assignments and reports
- Child-safe account model and privacy settings
- Offline mode for travel/classroom use
- Limited or gated external navigation for children

#### 6. Competitive and social systems

- Safe leaderboards scoped to class/friends/family
- Challenge-a-friend modes with privacy controls
- Personal best tracking by skill and difficulty
- Events/tournaments with anti-cheat safeguards

#### 7. Content breadth

- Topics beyond the four operations: fractions, decimals, percentages, algebra basics, geometry, measurement, time, money, word problems
- Real-world problem solving
- Mental math drills and fluency builders
- Exam-prep or worksheet-style practice modes

### Recommended screen flow

Successful apps typically make the next action obvious. A stronger screen flow for MathsApp would be:

1. **Welcome / role selection** – child, parent, teacher
2. **Learner setup** – age/grade, goals, baseline assessment
3. **Home dashboard** – continue learning, daily goal, streak, recent performance
4. **Mode selection** – learn, practice, challenge, review mistakes
5. **Session play** – short, focused activity with hints and rewards
6. **Results screen** – score, accuracy, time, mistakes, recommended next step
7. **Progress view** – skill map, badges, weekly summary
8. **Parent / teacher insights** – reports, assignment controls, weak-topic alerts

### Highest-priority product gaps

If MathsApp is starting from the current concept, these are the most important additions:

1. **Adaptive progression** so children are neither bored nor overwhelmed
2. **A strong home dashboard** with goals, streaks, and clear next actions
3. **Hints and explanations** so the app teaches, not only tests
4. **Reward systems and short game loops** to increase retention
5. **Parent reporting** so adults can see value and learning outcomes
6. **Broader topic coverage** beyond the four basic operations
7. **Multi-profile support** for families and schools sharing devices

### Features worth adding that even many successful apps still underdeliver

These additions could help MathsApp stand out rather than only catch up:

- **Mistake journal** that clusters repeated errors (for example, carry-over mistakes or multiplication fact gaps)
- **Emotion-aware session tuning** such as switching from timed mode to guided mode after repeated frustration
- **Explain-my-answer mode** where the child records or types how they solved a problem
- **Parent action plans** with offline follow-up activities linked to weak skills
- **Cross-device continuity** with seamless resume between phone, tablet, and web
- **Accessible multilingual mode** with narration and dyslexia-friendly presentation
- **Low-bandwidth/offline-first classroom mode** for schools with inconsistent connectivity
- **AI-generated practice sets** tuned to a learner’s exact misconception patterns
- **Healthy competition controls** that reward improvement and consistency, not just top scores

### Suggested phased roadmap

#### Phase 1: Core product

- Learner profiles
- Skill-based practice
- Difficulty progression
- Session summaries
- Basic achievements/streaks

#### Phase 2: Strong retention

- Daily goals
- Reward economy
- Mistake review mode
- Hints and worked examples
- Parent dashboard

#### Phase 3: Differentiators

- Adaptive engine
- Curriculum paths
- Classroom mode
- Social/family challenges
- Offline-first support

### Repository note

There is currently no implementation, build system, or automated test suite in this repository, so this issue has been addressed by adding the requested product gap analysis to the project documentation.
