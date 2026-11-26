/**
 * Central technical skills data.
 * Distinguishes clearly between Demonstrated Skills, Developing Skills, and Areas of Interest.
 * No arbitrary proficiency percentages are used; every technical skill links to verifiable evidence.
 */
export const skillStatusLegend = [
  { key: 'demonstrated', label: 'Demonstrated in Code / PRs' },
  { key: 'developing', label: 'Currently Developing' },
  { key: 'interest', label: 'Area of Study & Interest' },
];

export const skillCategories = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages used across academic prototypes, scripting, and browser-based projects.',
    items: [
      {
        name: 'Python',
        status: 'demonstrated',
        context: 'Modular CLI & voice-assistant architecture (VEDHA prototype) and log-analysis scripting.',
        evidenceLabel: 'log-analysis · GitHub',
        evidenceUrl: 'https://github.com/giteshpatil23/log-analysis',
      },
      {
        name: 'JavaScript (ES6+)',
        status: 'demonstrated',
        context: 'DOM debugging, feature detection, interactive AI playgrounds, and Playwright test suites.',
        evidenceLabel: 'Nexora & S&AI PRs',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/92',
      },
    ],
  },
  {
    id: 'web',
    index: '02',
    title: 'Web Technologies',
    description: 'Semantic markup, responsive styling, and safe browser DOM manipulation.',
    items: [
      {
        name: 'HTML5',
        status: 'demonstrated',
        context: 'Accessible form labels, native button semantics, viewport meta configuration, and JSON UI pages.',
        evidenceLabel: 'PR #83 · Accessibility',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/83',
      },
      {
        name: 'CSS3',
        status: 'demonstrated',
        context: 'Reduced-motion media queries, visible keyboard focus rings, and responsive layout verification.',
        evidenceLabel: 'PR #94 · Motion & Focus',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/94',
      },
      {
        name: 'DOM Manipulation',
        status: 'demonstrated',
        context: 'Safe rendering via textContent to prevent HTML injection, plus custom media player controls.',
        evidenceLabel: 'PR #93 · Safe textContent',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/93',
      },
    ],
  },
  {
    id: 'tools',
    index: '03',
    title: 'Developer Tools',
    description: 'Version control, collaborative workflows, and development environments.',
    items: [
      {
        name: 'Git',
        status: 'demonstrated',
        context: 'Branching, clean commit hygiene, diff verification (git diff --check), and fork-based PR workflows.',
        evidenceLabel: 'minigit & PRs',
        evidenceUrl: 'https://github.com/giteshpatil23/learning-area',
      },
      {
        name: 'GitHub',
        status: 'demonstrated',
        context: '10 pull requests submitted to S-AI-Projects/learning-area plus 10 public repositories.',
        evidenceLabel: 'github.com/giteshpatil23',
        evidenceUrl: 'https://github.com/giteshpatil23',
      },
      {
        name: 'VS Code / Cursor & CLI',
        status: 'developing',
        context: 'Daily development environment, Node.js test execution, and terminal-driven debugging workflows.',
        evidenceLabel: 'R18-T001–T010',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/95',
      },
    ],
  },
  {
    id: 'testing',
    index: '04',
    title: 'Testing & Development Practices',
    description: 'Automated browser verification, regression guards, and accessible UI engineering.',
    items: [
      {
        name: 'Playwright',
        status: 'demonstrated',
        context: 'End-to-end automated regression scripts across 10 S&AI tasks in fresh Chromium contexts.',
        evidenceLabel: 'PR #91 · Deterministic Tests',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/91',
      },
      {
        name: 'Debugging',
        status: 'demonstrated',
        context: 'Root-cause diagnosis of broken JavaScript logic and state transitions in interactive games.',
        evidenceLabel: 'PR #87 · Number Game Fix',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/87',
      },
      {
        name: 'Regression Testing',
        status: 'demonstrated',
        context: 'Detecting deliberate CSS/UI breakage, repeat initialization bugs, and broken image states.',
        evidenceLabel: 'PR #95 · JSON UI Regression',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/95',
      },
      {
        name: 'Accessibility Testing',
        status: 'demonstrated',
        context: 'Keyboard navigation (Enter/Space), aria-expanded states, form labels, and prefers-reduced-motion.',
        evidenceLabel: 'PR #83 & PR #94',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/83',
      },
      {
        name: 'Responsive Design Validation',
        status: 'demonstrated',
        context: 'Automated viewport geometry assertions at mobile (360×800), tablet (768px), and desktop (1280×800).',
        evidenceLabel: 'PR #84 · 38 Checks',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/84',
      },
      {
        name: 'Error Handling',
        status: 'demonstrated',
        context: 'Feature detection for HTMLMediaElement APIs and graceful fallbacks for unsupported media/images.',
        evidenceLabel: 'PR #92 & PR #89',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/92',
      },
    ],
  },
  {
    id: 'cs-interests',
    index: '05',
    title: 'Computer Science & Technical Interests',
    description: 'Foundational CS concepts and emerging domains actively explored through coursework and prototypes.',
    items: [
      {
        name: 'Programming Fundamentals & Problem-Solving',
        status: 'developing',
        context: 'Building systematic debugging habits, modular code organization, and structured problem decomposition.',
        evidenceLabel: 'Academic & S&AI Work',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/87',
      },
      {
        name: 'Data Structures & Algorithms',
        status: 'developing',
        context: 'Core area of ongoing first-year B.Tech study and problem-solving practice.',
        evidenceLabel: null,
        evidenceUrl: null,
      },
      {
        name: 'Artificial Intelligence & Machine Learning',
        status: 'interest',
        context: 'Primary B.Tech specialisation; explored via VEDHA, Nexora, and LLM Pipeline Explorer.',
        evidenceLabel: 'LLM Pipeline Explorer',
        evidenceUrl: 'https://github.com/giteshpatil23/llm-pipeline-explorer',
      },
      {
        name: 'Robotics & Automation',
        status: 'interest',
        context: 'Exploring voice-driven system automation and human-computer interaction workflows.',
        evidenceLabel: null,
        evidenceUrl: null,
      },
      {
        name: 'Cybersecurity',
        status: 'interest',
        context: 'Interest in secure coding fundamentals, input sanitization, and safe DOM rendering.',
        evidenceLabel: 'PR #93 · Injection Guard',
        evidenceUrl: 'https://github.com/S-AI-Projects/learning-area/pull/93',
      },
    ],
  },
];
