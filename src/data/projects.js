// Public portfolio content only. Optional source links must be publicly accessible.
// title = display name; description = short summary; tech = stack; live/github = public URLs.
export const projects = [
  {
    "title": "CampusAid",
    "caseStudy": {
      "role": "Full-stack development",
      "problem": "Students with disabilities need a way to request support while keeping eligibility documents private.",
      "solution": "Built request submission, administrator verification, approved public campaigns and contribution records for students, administrators and donors.",
      "decision": "Kept authorization, eligibility checks and private-file access in the FastAPI backend, with PostgreSQL and SQLAlchemy for relational data. Contributions record external payments rather than executing transfers.",
      "responsibilities": "Full-stack development across the React interface, FastAPI endpoints, relational data model and student, donor and administrator workflows.",
      "functionality": "Private support requests, administrator verification, approved campaigns, contribution records and role-based access to protected documents.",
      "lessons": "Sensitive documents need different access rules from public campaign content. Keeping publication and financial calculations in the backend provides a clear authority boundary; a contribution record must not be presented as verified bank settlement.",
      "outcomes": "A completed academic application with a public frontend demo and repository-documented verification and contribution workflows. No fundraising totals, adoption figures or live payment-settlement results are claimed."
    },
    "status": "Completed",
    "image": "/optimized/campus-aid-preview-1354.webp",
    "live": "https://campus-aid-psi.vercel.app/",
    "description": "A student support platform connecting students with disabilities, university administrators, and donors through verified fundraising requests.",
    "tech": [
      "React",
      "Tailwind",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL"
    ],
    "category": "Full-Stack",
    "id": "campusaid",
    "businessSummary": "A clearer path from student support requests to verified campaigns.",
    "challenge": "Students with disabilities need to request support while keeping sensitive eligibility documents private.",
    "audience": "Students, university administrators and donors",
    "categoryLabel": "Student support platform",
    "role": "Full-stack development",
    "imageAlt": "CampusAid student support campaign dashboard",
    "featured": true,
    "displayOrder": 3,
    "imageWidth": 1354,
    "imageHeight": 676,
    "imageSrcSet": "/optimized/campus-aid-preview-640.webp 640w, /optimized/campus-aid-preview-1354.webp 1354w"
  },
  {
    "title": "HostelAssess",
    "caseStudy": {
      "role": "Full-stack development",
      "problem": "Hostel feedback and complaints need a consistent submission process and a clear route for administrator follow-up.",
      "solution": "Built student assessment and complaint flows, submission history, and administrator dashboards for reviewing feedback and updating complaint status.",
      "decision": "Enforced one assessment per student, hostel and academic session through a compound MongoDB index, with the API assigning identity and session values."
    },
    "status": "Completed",
    "image": "/optimized/hostelassess-preview-1349.webp",
    "github": "https://github.com/Nstrange18/HostelAssess",
    "live": "https://hostel-assess.vercel.app/",
    "description": "A hostel feedback platform where students submit assessments and complaints, and administrators review feedback and manage follow-up across the institution.",
    "tech": [
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "category": "Full-Stack",
    "id": "hostelassess",
    "role": "Full-stack development",
    "imageAlt": "HostelAssess student feedback interface",
    "featured": false,
    "displayOrder": 11,
    "imageWidth": 1349,
    "imageHeight": 685,
    "imageSrcSet": "/optimized/hostelassess-preview-640.webp 640w, /optimized/hostelassess-preview-1349.webp 1349w"
  },
  {
    "title": "SmartTask",
    "description": "Task & project management app with authentication and dashboards.",
    "tech": [
      "React",
      "Node",
      "MongoDB"
    ],
    "image": "/smarttask-preview.webp",
    "github": "https://github.com/Nstrange18/Smarttask",
    "live": "https://smarttask-nu.vercel.app/",
    "category": "Full-Stack",
    "status": "Completed",
    "id": "smarttask",
    "role": "Full-stack development",
    "imageAlt": "SmartTask task management dashboard",
    "featured": false,
    "displayOrder": 12,
    "imageWidth": 1346,
    "imageHeight": 685,
    "imageSrcSet": "/optimized/smarttask-preview-640.webp 640w, /smarttask-preview.webp 1346w"
  },
  {
    "title": "CampusSpot",
    "description": "Student housing platform with listings and search. Led the frontend team, contributing interface development within a collaborative project.",
    "tech": [
      "React"
    ],
    "image": "/campusspot-preview.webp",
    "live": "https://campus-spot-lac.vercel.app/",
    "category": "Full-Stack",
    "status": "Pending",
    "id": "campusspot",
    "role": "Frontend team leadership",
    "imageAlt": "CampusSpot student housing listings",
    "featured": false,
    "displayOrder": 13,
    "imageWidth": 1365,
    "imageHeight": 684,
    "imageSrcSet": "/optimized/campusspot-preview-640.webp 640w, /campusspot-preview.webp 1365w"
  },
  {
    "title": "Biru",
    "description": "A responsive business website with an EmailJS contact integration.",
    "tech": [
      "React",
      "Tailwind",
      "EmailJS"
    ],
    "image": "/biru-preview.webp",
    "github": "https://github.com/Nstrange18/Biru-app",
    "live": "https://biru-app.vercel.app/",
    "category": "Front-End",
    "status": "Completed",
    "id": "biru",
    "role": "Frontend development",
    "imageAlt": "Biru business website homepage",
    "featured": false,
    "displayOrder": 14,
    "imageWidth": 1365,
    "imageHeight": 686,
    "imageSrcSet": "/optimized/biru-preview-640.webp 640w, /biru-preview.webp 1365w"
  },
  {
    "title": "COFFLAVOUR",
    "description": "Responsive website for a coffee shop.",
    "tech": [
      "React",
      "Vanilla",
      "MOCK API"
    ],
    "image": "/Cofflavour.webp",
    "github": "https://github.com/Nstrange18/Cofflavour",
    "live": "https://cofflavour-q6sj.vercel.app/",
    "category": "Front-End",
    "status": "Completed",
    "id": "cofflavour",
    "role": "Frontend development",
    "imageAlt": "COFFLAVOUR coffee shop homepage",
    "featured": false,
    "displayOrder": 15,
    "imageWidth": 1365,
    "imageHeight": 687,
    "imageSrcSet": "/optimized/cofflavour-640.webp 640w, /Cofflavour.webp 1365w"
  },
  {
    "title": "VowLink",
    "caseStudy": {
      "role": "Full-stack development",
      "problem": "Couples need to coordinate invitations, guest responses and seating without scattering the work across separate tools.",
      "solution": "Built invitation design, guest management, RSVP tracking, seating and check-in workflows. Provider-dependent integrations continue to evolve.",
      "decision": "Used a React interface with an Express API and MongoDB. Transaction-backed event creation keeps related records consistent when setting up an event.",
      "responsibilities": "Full-stack development across the invitation interface, guest and RSVP workflows, backend APIs and event data model.",
      "functionality": "Invitation customization, guest lists, RSVP tracking, seating plans and check-in. Email, WhatsApp and payment features depend on their configured providers.",
      "lessons": "Event setup creates related records that need to remain consistent. Database transactions address that boundary, while notifications run separately after persistence so a provider failure cannot undo a saved response.",
      "outcomes": "A publicly deployed wedding-planning product with ongoing development and a linked source repository. Provider setup and delivery must be verified separately; no client results or usage statistics are asserted."
    },
    "description": "A wedding planning application bringing invitations, guest management, RSVP tracking and seating plans into one workspace.",
    "tech": [
      "React",
      "Tailwind",
      "Node",
      "MongoDB"
    ],
    "image": "/optimized/vow-link-preview-1365.webp",
    "github": "https://github.com/Nstrange18/VowLink",
    "live": "https://vowlink.co/",
    "category": "Full-Stack",
    "status": "Live · Active development",
    "id": "vowlink",
    "businessSummary": "Wedding invitations and guest coordination in one workspace.",
    "challenge": "Couples need a simpler way to manage invitations, responses and seating without juggling separate tools.",
    "audience": "Couples planning a wedding",
    "role": "Full-stack development",
    "imageAlt": "VowLink wedding invitation and guest management interface",
    "featured": true,
    "displayOrder": 1,
    "imageWidth": 1365,
    "imageHeight": 688,
    "imageSrcSet": "/optimized/vow-link-preview-640.webp 640w, /optimized/vow-link-preview-1365.webp 1365w",
    "releaseNote": "A live wedding planning workspace with ongoing product development."
  },
  {
    "title": "Delobie",
    "image": "/optimized/delobie-preview-1348.webp",
    "description": "An event discovery and management platform under development at FocusGrid. Contributing to interface and product development as part of a professional team.",
    "tech": [
      "React",
      "TypeScript"
    ],
    "category": "Full-Stack",
    "status": "Pending",
    "id": "delobie",
    "role": "Collaborative development at FocusGrid",
    "imageAlt": "Delobie event discovery dashboard, work in progress",
    "featured": false,
    "displayOrder": 17,
    "imageWidth": 1348,
    "imageHeight": 683,
    "imageSrcSet": "/optimized/delobie-preview-640.webp 640w, /optimized/delobie-preview-1348.webp 1348w"
  },
  {
    "title": "DearScene",
    "image": "/optimized/dearscene-preview-1349.webp",
    "live": "https://dearscene.pages.dev/",
    "caseStudy": {
      "role": "Sole developer / Full-stack development",
      "problem": "People need a way to turn photos, videos and personal messages into a story they can share for a celebration or milestone.",
      "solution": "Built template discovery, scene editing and local drafts, with creator accounts and persistent story management. Hosted media uploads remain gated pending activation review.",
      "decision": "Used React and TypeScript for the editor, browser storage for device drafts, and Supabase for accounts and story persistence. Unlisted publishing is implemented separately from the gated media-upload pipeline; full production release acceptance remains to be confirmed.",
      "responsibilities": "Sole developer responsible for template discovery, the scene editor, device-draft handling and integration with creator accounts and persistent stories.",
      "functionality": "A searchable template gallery, scene editing, local drafts, story viewers, creator accounts and account story management. Hosted uploads are gated in production.",
      "lessons": "A device draft and an account-owned story have different persistence and access requirements. Separate local storage from authenticated saves, protect ownership checks and handle stale revisions rather than silently overwriting another device's work.",
      "outcomes": "The core application is completed and publicly deployed. Repository evidence covers accounts, stories and unlisted publishing; this portfolio does not assert that gated media uploads or end-to-end production publishing have passed release acceptance."
    },
    "description": "A storytelling application with a template gallery, scene editor, device drafts and creator accounts.",
    "tech": [
      "React",
      "TypeScript",
      "Tailwind",
      "Supabase"
    ],
    "category": "Full-Stack",
    "status": "Completed",
    "id": "dearscene",
    "businessSummary": "Personal memories, turned into stories people can share.",
    "challenge": "A template-led editor helps people shape their photos and messages into a celebration or milestone story.",
    "audience": "People celebrating milestones and everyday moments",
    "categoryLabel": "Storytelling application",
    "role": "Sole developer / Full-stack development",
    "imageAlt": "DearScene storytelling homepage with template discovery",
    "featured": true,
    "displayOrder": 2,
    "imageWidth": 1349,
    "imageHeight": 687,
    "imageSrcSet": "/optimized/dearscene-preview-640.webp 640w, /optimized/dearscene-preview-1349.webp 1349w",
    "releaseNote": "Core application completed and deployed. Hosted media uploads remain gated; account publishing depends on configured production services."
  }
];

export const featuredProjects = projects.filter(project => project.featured).sort((a, b) => a.displayOrder - b.displayOrder);
export const otherProjects = projects.filter(project => !project.featured).sort((a, b) => a.displayOrder - b.displayOrder);
