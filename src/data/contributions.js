/**
 * Verified S&AI Open-Source Contributions in S-AI-Projects/learning-area.
 * All 10 PRs retrieved and verified directly from GitHub API (author: giteshpatil23).
 */
export const contributionsMeta = {
  organisation: 'S-AI-Projects',
  repository: 'learning-area',
  repositoryUrl: 'https://github.com/S-AI-Projects/learning-area',
  authorUrl: 'https://github.com/giteshpatil23',
  totalVerified: 10,
  prRangeNote: 'PRs #83–#95 (10 verified submissions by giteshpatil23)',
};

export const contributions = [
  {
    taskId: 'R18-T001',
    prNumber: 83,
    title: 'R18-T001: Verify keyboard use in assessment comments',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/83',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-14',
    area: 'Accessibility & Form Semantics',
    mappingVerified: true,
    problem:
      'In the accessibility assessment page, the comments toggle was implemented as a non-focusable <div> rather than a native button, preventing Enter/Space keyboard activation, while the name and comment inputs lacked associated <label> elements.',
    changes:
      'Converted the comments toggle to a native <button> with accurate aria-expanded state updates, paired form inputs with explicit <label> elements, and added a 9-check Playwright test (tests/course/r18-t001.mjs) plus baseline/after evidence in work/R18-T001/.',
    whyNecessary:
      'Keyboard-only users and screen readers cannot reliably discover, focus, or activate interactive controls built from generic divs or unlabelled form fields.',
    concepts: ['Semantic HTML', 'ARIA (aria-expanded)', 'Keyboard Focus', 'Playwright E2E'],
    filesChanged: [
      'accessibility/assessment-start/assessment-files/index.html',
      'accessibility/assessment-start/assessment-files/main.js',
      'tests/course/r18-t001.mjs',
      'work/R18-T001/results.md',
    ],
  },
  {
    taskId: 'R18-T002',
    prNumber: 84,
    title: 'Add responsive layout checks for JSON task',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/84',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-15',
    area: 'Responsive Viewport & Layout Validation',
    mappingVerified: true,
    problem:
      'The JSON task page (json1.html) lacked a responsive <meta name="viewport"> tag, causing mobile browsers to render at a desktop virtual width with poor scaling and layout inconsistencies.',
    changes:
      'Added the viewport meta tag to javascript/oojs/tasks/json/json1.html and authored tests/course/r18-t002.mjs verifying 38 layout and overflow checks across 360×800 and 1280×800 viewports with before/after screenshots.',
    whyNecessary:
      'Without a viewport meta directive and automated multi-viewport assertions, mobile layout regressions and horizontal overflow go undetected.',
    concepts: ['Responsive Meta Viewport', 'Multi-Viewport Testing', 'Layout Geometry', 'Visual Evidence'],
    filesChanged: [
      'javascript/oojs/tasks/json/json1.html',
      'tests/course/r18-t002.mjs',
      'work/R18-T002/baseline-inspect.mjs',
      'work/R18-T002/baseline-report.json',
    ],
  },
  {
    taskId: 'R18-T003',
    prNumber: 89,
    title: 'R18-T003: Add document manipulation error-state regression test',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/89',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'Image Failure Handling & Alt Text',
    mappingVerified: true,
    problem:
      'The document-manipulation example had no automated verification covering how the page behaves when image requests fail versus when they load normally, nor checks for descriptive alt text and link targets.',
    changes:
      'Added Playwright regression test tests/course/r18-t003.mjs simulating both failed and restored image requests, asserting descriptive alternative text, layout stability, link destination, and zero page errors.',
    whyNecessary:
      'Broken media assets can silently degrade accessibility and layout if fallback alt text and recovery paths are not tested under network failure conditions.',
    concepts: ['Network Request Interception', 'Alternative Text', 'Error-State Testing', 'Playwright'],
    filesChanged: [
      'javascript/apis/document-manipulation/README.md',
      'tests/course/r18-t003.mjs',
      'work/R18-T003/README.md',
      'work/R18-T003/test-results.txt',
    ],
  },
  {
    taskId: 'R18-T004',
    prNumber: 90,
    title: 'R18-T004: Add repeat initialization regression test',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/90',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'Duplicate Initialisation Regression',
    mappingVerified: true,
    problem:
      'Interactive form scripts can accidentally attach duplicate event listeners or inject repeated DOM nodes if initialized more than once during lifecycle re-runs.',
    changes:
      'Created tests/course/r18-t004.mjs and documentation for html/forms/image-type-xy-coords/ to test duplicate DOM prevention, click coordinate event effects, computed styling, and listener cleanup.',
    whyNecessary:
      'Idempotent initialization guards prevent memory leaks, double-fired handlers, and corrupted UI state on repeated setup.',
    concepts: ['Idempotency', 'Event Listener Cleanup', 'DOM Integrity', 'Regression Testing'],
    filesChanged: [
      'html/forms/image-type-xy-coords/README.md',
      'tests/course/r18-t004.mjs',
      'work/R18-T004/README.md',
    ],
  },
  {
    taskId: 'R18-T005',
    prNumber: 91,
    title: 'R18-T005: Add deterministic browser tests for first HTML form',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/91',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'Deterministic Form Testing',
    mappingVerified: true,
    problem:
      'The introductory HTML form example lacked isolated, repeatable browser tests capable of verifying form submission without external network flakiness or shared browser state.',
    changes:
      'Added tests/course/r18-t005.mjs using two fresh isolated browser contexts and local form submission fixtures, preserving the original HTML example while documenting baseline and test environment.',
    whyNecessary:
      'Deterministic tests in fresh contexts ensure form validation and submission behaviour are reproducible across CI and local environments.',
    concepts: ['Browser Context Isolation', 'Local Fixtures', 'Form Submission', 'Determinism'],
    filesChanged: [
      'html/forms/your-first-HTML-form/README.md',
      'tests/course/r18-t005.mjs',
      'work/R18-T005/README.md',
    ],
  },
  {
    taskId: 'R18-T006',
    prNumber: 92,
    title: 'R18-T006: Handle unsupported video media features',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/92',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'Video Fallback & Feature Detection',
    mappingVerified: true,
    problem:
      'Custom video player scripts can fail or hide controls completely if the browser environment does not support expected HTMLMediaElement APIs.',
    changes:
      'Implemented custom-player.js with explicit feature detection for HTMLMediaElement, custom play/stop controls for supported browsers, an explicit fallback message with native controls retained when unsupported, and 6 Playwright checks (tests/course/r18-t006.mjs).',
    whyNecessary:
      'Progressive enhancement guarantees users still retain working native video playback even when custom media APIs are unavailable.',
    concepts: ['Feature Detection', 'HTMLMediaElement API', 'Progressive Enhancement', 'Fallback UI'],
    filesChanged: [
      'javascript/apis/video-audio/start/custom-player.js',
      'javascript/apis/video-audio/start/README.md',
      'tests/course/r18-t006.mjs',
      'work/R18-T006/README.md',
    ],
  },
  {
    taskId: 'R18-T007',
    prNumber: 87,
    title: 'R18-T007: Publish a tested walkthrough for number guessing game',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/87',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-16',
    area: 'JavaScript Debugging & Game Tests',
    mappingVerified: true,
    problem:
      'The troubleshooting number-guessing-game HTML file contained JavaScript bugs (method casing, selector, and event issues) that prevented gameplay, feedback, and reset from functioning.',
    changes:
      'Fixed the 5 JavaScript errors in number-game-errors.html, authored tests/course/r18-t007.mjs covering 6 automated gameplay/reset/layout checks, and published baseline, walkthrough, and test evidence in work/R18-T007/.',
    whyNecessary:
      'Verifying bug fixes with both automated end-to-end assertions and a reproducible walkthrough ensures the game state machine works reliably.',
    concepts: ['JavaScript Debugging', 'State Transitions', 'DOM Event Binding', 'Playwright E2E'],
    filesChanged: [
      'javascript/introduction-to-js-1/troubleshooting/number-game-errors.html',
      'tests/course/r18-t007.mjs',
      'work/R18-T007/walkthrough.md',
      'work/R18-T007/test-results.md',
    ],
  },
  {
    taskId: 'R18-T008',
    prNumber: 93,
    title: 'R18-T008: Keep fixture text as text',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/93',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'Safe DOM Updates & Injection Testing',
    mappingVerified: true,
    problem:
      'Rendering untrusted or HTML-like strings through innerHTML can parse markup, create unintended DOM elements, or execute inline event handlers.',
    changes:
      'Added an isolated safe text-rendering fixture (css/web-fonts/text-rendering.html) using textContent, paired with tests/course/r18-t008.mjs verifying that HTML-like input renders literally without creating child elements or executing handlers.',
    whyNecessary:
      'Using textContent instead of HTML parsing is a foundational defense against DOM-based XSS and markup corruption.',
    concepts: ['DOM Security', 'textContent vs innerHTML', 'XSS Prevention', 'Playwright Verification'],
    filesChanged: [
      'css/web-fonts/text-rendering.html',
      'css/web-fonts/README.md',
      'tests/course/r18-t008.mjs',
      'work/R18-T008/after.txt',
    ],
  },
  {
    taskId: 'R18-T009',
    prNumber: 94,
    title: 'R18-T009: Respect motion and focus preferences',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/94',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'Keyboard Focus & Reduced Motion',
    mappingVerified: true,
    problem:
      'The sequencing-animations start page lacked keyboard focusability on its image elements, visible focus indicators, and CSS support for users who prefer reduced motion.',
    changes:
      'Updated index.html and style.css to add keyboard accessibility, visible focus outlines, and prefers-reduced-motion rules disabling animations/transitions, verified in tests/course/r18-t009.mjs at 768px and 1280px with emulated reduced motion.',
    whyNecessary:
      'Users sensitive to motion or navigating via keyboard require static fallback states and clear focus indicators to use web interfaces safely.',
    concepts: ['prefers-reduced-motion', 'Focus-Visible Indicators', 'Media Emulation', 'Accessibility'],
    filesChanged: [
      'javascript/asynchronous/sequencing-animations/start/index.html',
      'javascript/asynchronous/sequencing-animations/start/style.css',
      'tests/course/r18-t009.mjs',
      'work/R18-T009/after.txt',
    ],
  },
  {
    taskId: 'R18-T010',
    prNumber: 95,
    title: 'R18-T010: Catch a plausible JSON UI regression',
    url: 'https://github.com/S-AI-Projects/learning-area/pull/95',
    status: 'Open (Submitted)',
    submittedAt: '2026-11-18',
    area: 'JSON, UI & Layout Regression Testing',
    mappingVerified: true,
    problem:
      'The superhero JSON example needed a completed implementation plus a regression test proven to fail when a plausible CSS/layout mutation breaks the visual presentation.',
    changes:
      'Completed javascript/oojs/json/heroes.html, added tests/course/r18-t010.mjs asserting all three hero cards render with valid layout, and verified that a deliberate CSS mutation is caught by the test suite.',
    whyNecessary:
      'Mutation-testing a regression suite confirms that automated tests actually detect real visual and data-rendering failures rather than passing vacuously.',
    concepts: ['JSON Data Rendering', 'UI Regression Testing', 'Mutation Verification', 'Playwright'],
    filesChanged: [
      'javascript/oojs/json/heroes.html',
      'javascript/oojs/json/README.md',
      'tests/course/r18-t010.mjs',
      'work/R18-T010/after.txt',
    ],
  },
];
