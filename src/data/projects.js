/**
 * Central selected technical projects data.
 * Prioritizes VEDHA and SpringSage, plus verified public repositories from giteshpatil23.
 * Placeholders for unavailable private/team links are explicitly labelled.
 */
export const projects = [
  {
    id: 'vedha',
    code: 'PROJECT 01',
    name: 'VEDHA',
    subtitle: 'Virtual Executive for Digital and Human Assistance',
    badge: 'Personal AI Assistant Project',
    status: 'Early Working Prototype',
    overview:
      'VEDHA is a personal AI assistant project aimed at building a voice-first digital companion capable of understanding natural requests, conducting AI-powered conversations, and eventually assisting with computer automation and technical workflows.',
    problem:
      'Most consumer assistants are locked into closed ecosystems and lack transparent, modular pipelines for local macOS automation, multilingual Indian-language voice support, and developer customization.',
    solution:
      'Designed a clean, modular Python prototype separating speech recognition, conversation state, LLM provider abstraction, speech synthesis, and configuration management, with CLI execution and text-mode debugging.',
    architecture:
      'Pipeline flow: Audio/Text Input → speech_recognition.py → conversation.py (context & intent) → llm_provider.py (model abstraction) → speech_synthesis.py (spoken output), coordinated by main.py, voice_audition.py, and config.py.',
    stack: ['Python', 'Modular CLI', 'Azure Speech (Planned/In Progress)', 'OpenAI API (Direction)', 'macOS Speech Synthesis'],
    individualContribution:
      'Creator and sole developer — designed the modular package architecture, CLI runner, text-mode debugging loop, and language-selection tests.',
    implementedVsRoadmap: {
      implemented: [
        'Modular Python codebase (main.py, voice_audition.py, vedha/ package)',
        'Separated speech_recognition.py, conversation.py, llm_provider.py, speech_synthesis.py, config.py',
        'CLI execution, text-mode debugging, and language-selection tests',
      ],
      roadmap: [
        'Azure Speech multilingual recognition & language identification (English, Hindi, Marathi)',
        'OpenAI API response generation & macOS native speech synthesis',
        'Mac automation, coding assistance, long-term memory, and smart-home/IoT integration',
      ],
    },
    repoUrl: null,
    repoPlaceholder: '[Repository Private / Pending Public Release]',
    demoUrl: null,
    docsUrl: null,
  },
  {
    id: 'springsage',
    code: 'PROJECT 02',
    name: 'SpringSage',
    subtitle: 'AI-Based Spring Revival and Recharge Planning for Tribal Areas',
    badge: 'Academic Team Project · PS 26240',
    status: 'Interactive Prototype Deployed',
    overview:
      'An academic team project addressing Problem Statement 26240: monitoring mountain spring systems, assessing groundwater recharge potential, and prioritising watershed interventions across tribal regions.',
    problem:
      'Mountain and tribal communities depend heavily on natural springs that are drying or becoming seasonal due to erratic rainfall and land-use changes, yet field teams lack unified spatial tools to map springsheds and prioritise recharge sites.',
    solution:
      'A web-based Mountain Water Intelligence platform featuring an interactive Springshed Explorer (/explorer) that overlays springs, drainage networks, lineaments, geology, land use, and recharge potential with analytical charts.',
    architecture:
      'Client-side React SPA with a persistent AppShell, Leaflet-based GeoMap component for multi-layer GIS visualization, SpringDrawer detail panels, and Recharts (BarChart / AreaChart) for springshed analytics.',
    stack: ['React', 'JavaScript / TypeScript', 'Leaflet (GIS Mapping)', 'Recharts', 'Tailwind / Modern CSS'],
    individualContribution:
      'Collaborative academic team project. [Editable Placeholder: Add Gitesh Patil’s specific assigned modules/contributions here after team sign-off — do not attribute team-wide work solely to one member.]',
    implementedVsRoadmap: {
      implemented: [
        'Interactive GIS Springshed Explorer (/explorer) with Leaflet map layers',
        'Spring system monitoring views, SpringDrawer inspection, and recharge-potential charts',
        'Live web prototype deployed for academic demonstration (not yet field-validated)',
      ],
      roadmap: [
        'Field-data calibration and scientific validation with hydrological datasets',
        'Offline-first mobile collection support for watershed field workers',
      ],
    },
    repoUrl: null,
    repoPlaceholder: '[Team Repository Link Pending Public Release]',
    demoUrl: 'https://springsage-watershed-mapper.lovable.app/',
    docsUrl: null,
  },
  {
    id: 'nexora',
    code: 'PROJECT 03',
    name: 'NEXORA',
    subtitle: 'The Intelligence Playground — Interactive LLM Parameter & Prompt Explorer',
    badge: 'Independent Web Project',
    status: 'Deployed & Open Source',
    overview:
      'An interactive AI playground built to explore Large Language Models, configure generation parameters, experiment with prompts, and inspect live responses powered by the Groq API.',
    problem:
      'Beginners learning how LLMs respond to prompt structure and sampling parameters often lack a lightweight, distraction-free sandbox to test parameter changes in real time.',
    solution:
      'Built a responsive web interface paired with a serverless API endpoint (api/chat.js) that forwards prompt configurations to the Groq API and displays structured responses.',
    architecture:
      'Static/modular HTML, CSS, and JavaScript frontend communicating with a serverless Node.js API route (api/chat.js) deployed on Vercel.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Groq API', 'Vercel Serverless'],
    individualContribution:
      'Designed and implemented the frontend interface, parameter controls, and serverless Groq API integration.',
    implementedVsRoadmap: null,
    repoUrl: 'https://github.com/giteshpatil23/Nexora',
    repoPlaceholder: null,
    demoUrl: 'https://nexora-compiler15.vercel.app',
    docsUrl: null,
  },
  {
    id: 'llm-pipeline-explorer',
    code: 'PROJECT 04',
    name: 'LLM Pipeline Explorer',
    subtitle: 'Visualizing How Large Language Models Process Prompts Step by Step',
    badge: 'Educational AI Tool',
    status: 'Deployed & Open Source',
    overview:
      'An interactive educational web tool that visualizes how Large Language Models transform a raw user prompt from tokenization through embeddings, attention/processing, to final token generation.',
    problem:
      'Students starting in AI & ML often treat LLMs as opaque black boxes without an intuitive visual mental model of tokenization and sequential decoding.',
    solution:
      'Created a single-page interactive visualizer that breaks down each pipeline stage with clear explanations and step-by-step inspection.',
    architecture:
      'Self-contained client-side HTML/CSS/JavaScript educational application deployed on Vercel.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    individualContribution:
      'Sole creator — built the interactive stage visualizations and educational copy.',
    implementedVsRoadmap: null,
    repoUrl: 'https://github.com/giteshpatil23/llm-pipeline-explorer',
    repoPlaceholder: null,
    demoUrl: 'https://llm-pipeline-explorer-kappa.vercel.app',
    docsUrl: null,
  },
];
