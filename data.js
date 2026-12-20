/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Update any field below to customize your portfolio website.
 * All placeholders are clearly marked so you can replace them with your real
 * details, images, certificates, projects, and achievements anytime.
 *
 * TIP: You can also click the "Edit Portfolio" button on the website to edit
 * fields directly in your browser and export an updated data.js file!
 * ============================================================================
 */

window.PORTFOLIO_DEFAULT_DATA = {
  personal: {
    name: "Madhuri Krishnamohan Jaiswal",
    shortName: "Madhuri Jaiswal",
    age: "[Add Age]", // Example: "19" or "20"
    gender: "Female",
    roleHeadline: "B.Sc. IT Student & Aspiring Full Stack Web Developer",
    heroGreeting: "Hello, I'm",
    heroSummary:
      "A passionate Bachelor of Science in Information Technology student building a strong foundation in web technologies and working toward becoming a professional Software Developer and Full Stack Web Developer.",
    profilePhoto: "assets/profile-placeholder.svg", // Replace with e.g. "assets/my-photo.jpg"
    email: "[Add Your Email, e.g. madhuri@example.com]",
    phone: "[Add Phone — Optional]",
    location: "[Add City, State — e.g. Navi Mumbai, Maharashtra]",
    languages: "[Add Languages — e.g. English, Hindi, Marathi]",
    availability: "Open to Internships, College Projects & Learning Opportunities",
    resumeUrl: "", // Optional: set to "assets/Madhuri_Jaiswal_Resume.pdf" when ready. If empty, the site generates a printable Resume from your portfolio data!
    socials: {
      linkedin: "https://www.linkedin.com/in/your-linkedin-username",
      github: "https://github.com/your-github-username",
      instagram: "https://www.instagram.com/your-instagram-username"
    }
  },

  about: {
    introParagraphs: [
      "I am Madhuri Krishnamohan Jaiswal, currently pursuing a Bachelor of Science in Information Technology (B.Sc. IT) at Yashwantrao Chavan College of Arts, Commerce and Science, with an expected graduation in 2027.",
      "I enjoy turning ideas into clean, user-friendly web interfaces using HTML and CSS while continuously expanding my knowledge of JavaScript and modern full stack development. I love learning how software works from end to end and collaborating on meaningful tech initiatives."
    ],
    interests: [
      "Web Design & Front-End Development",
      "Full Stack Engineering",
      "Problem Solving & Logical Thinking",
      "[Add Personal Hobby / Interest]"
    ],
    personalityTraits: [
      "Curious Learner",
      "Detail-Oriented",
      "Team Collaborator",
      "Growth Mindset"
    ],
    careerGoalTitle: "Aspiring Software Developer & Full Stack Web Developer",
    careerGoalDescription:
      "My career goal is to become a skilled Software Developer and Full Stack Web Developer capable of building reliable, accessible, and impactful web applications from front-end UI to back-end APIs and databases."
  },

  education: [
    {
      id: "edu-bsc-it",
      degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
      institution: "Yashwantrao Chavan College of Arts, Commerce and Science",
      duration: "Expected Graduation: 2027",
      status: "Currently Pursuing",
      marksPlaceholder: "[Add Current CGPA / Percentage — Optional]",
      highlights: [
        "Building strong fundamentals in Information Technology, programming, and web development.",
        "[Add Core Subjects / Semester Highlights — Optional]"
      ]
    },
    {
      id: "edu-hsc",
      degree: "[Add Previous Education, e.g. Higher Secondary (12th)]",
      institution: "[Add Junior College / School Name]",
      duration: "[Add Year — Optional]",
      status: "Editable Placeholder",
      marksPlaceholder: "[Add Percentage / Grade — Optional]",
      highlights: [
        "[Add Stream / Key Subjects — Optional]"
      ],
      isPlaceholder: true
    }
  ],

  skills: [
    {
      id: "skill-html",
      name: "HTML",
      levelLabel: "Core Skill",
      progress: 85,
      category: "Frontend",
      description: "Semantic markup, accessible forms, structured page layouts, and modern HTML5 elements."
    },
    {
      id: "skill-css",
      name: "CSS",
      levelLabel: "Core Skill",
      progress: 80,
      category: "Frontend",
      description: "Responsive Flexbox & Grid layouts, custom styling, animations, and clean UI design."
    },
    {
      id: "skill-basic-web",
      name: "Basic Web Development",
      levelLabel: "Foundational",
      progress: 75,
      category: "Web",
      description: "Building structured static and interactive websites, responsive design, and browser debugging."
    },
    {
      id: "skill-fullstack",
      name: "Full Stack Development",
      levelLabel: "Learning",
      progress: 45,
      category: "Full Stack",
      description: "Actively learning JavaScript interactivity, backend fundamentals, APIs, and database concepts."
    }
  ],

  projects: [
    {
      id: "proj-1",
      title: "[Project 1 Title — Editable Placeholder]",
      category: "Web Development",
      image: "assets/project-placeholder-1.svg",
      description:
        "[Add a short description of your project, what problem it solves, and what you built using HTML, CSS, or JavaScript.]",
      tags: ["HTML", "CSS", "Responsive Design"],
      liveDemoUrl: "#",
      sourceCodeUrl: "#",
      isPlaceholder: true
    },
    {
      id: "proj-2",
      title: "[Project 2 Title — Editable Placeholder]",
      category: "Frontend UI",
      image: "assets/project-placeholder-2.svg",
      description:
        "[Add details about your second web development project, key features, and your role or learning takeaways.]",
      tags: ["HTML", "CSS", "JavaScript"],
      liveDemoUrl: "#",
      sourceCodeUrl: "#",
      isPlaceholder: true
    },
    {
      id: "proj-3",
      title: "[Project 3 Title — Editable Placeholder]",
      category: "Full Stack (Learning)",
      image: "assets/project-placeholder-3.svg",
      description:
        "[Showcase an upcoming or practice full stack project with its tech stack, screenshots, and live demo link.]",
      tags: ["Web App", "Full Stack Learning"],
      liveDemoUrl: "#",
      sourceCodeUrl: "#",
      isPlaceholder: true
    }
  ],

  // Separate Participation & Achievements sections (No fabricated credentials!)
  collegeParticipation: [
    {
      id: "part-1",
      title: "[Add College Committee / Club / Seminar Participation]",
      organization: "Yashwantrao Chavan College of Arts, Commerce and Science",
      date: "[Add Month / Year]",
      role: "[Add Role, e.g. Volunteer / Participant / Member]",
      description:
        "[Describe your involvement in college tech clubs, IT fests, cultural teams, or academic activities.]",
      isPlaceholder: true
    },
    {
      id: "part-2",
      title: "[Add Another College Participation Entry]",
      organization: "[Department of Information Technology / College Event]",
      date: "[Add Month / Year]",
      role: "[Add Role]",
      description:
        "[Add details about teamwork, coordination, or campus initiatives you contributed to.]",
      isPlaceholder: true
    }
  ],

  eventsAndActivities: [
    {
      id: "event-1",
      title: "[Add Tech Event, Hackathon, or Competition Name]",
      organizer: "[Add Organizer / College / Community]",
      date: "[Add Date]",
      description:
        "[Describe the event or extracurricular activity you attended or helped organize.]",
      isPlaceholder: true
    },
    {
      id: "event-2",
      title: "[Add Coding Meetup, Quiz, or Campus Activity]",
      organizer: "[Add Organizer]",
      date: "[Add Date]",
      description:
        "[Share what you experienced, built, or learned during this activity.]",
      isPlaceholder: true
    }
  ],

  certificates: [
    {
      id: "cert-1",
      title: "[Add Certificate Title — e.g. Web Development Fundamentals]",
      issuer: "[Add Issuing Organization / Platform]",
      date: "[Add Completion Date]",
      credentialUrl: "#",
      image: "assets/certificate-placeholder.svg",
      description:
        "[Add skills covered or verification ID once you earn or upload your certificate.]",
      isPlaceholder: true
    },
    {
      id: "cert-2",
      title: "[Add Second Certificate Title]",
      issuer: "[Add Issuing Organization]",
      date: "[Add Completion Date]",
      credentialUrl: "#",
      image: "assets/certificate-placeholder.svg",
      description:
        "[Replace this placeholder with your real certificate details and credential link.]",
      isPlaceholder: true
    }
  ],

  workshops: [
    {
      id: "work-1",
      title: "[Add Workshop / Bootcamp Title]",
      conductor: "[Add Speaker / Institution / Organization]",
      date: "[Add Date & Duration]",
      description:
        "[Summarize hands-on topics practiced during the workshop, such as HTML/CSS, Git, or Full Stack concepts.]",
      isPlaceholder: true
    },
    {
      id: "work-2",
      title: "[Add Second Workshop / Seminar Title]",
      conductor: "[Add Speaker / Organization]",
      date: "[Add Date]",
      description:
        "[Add key takeaways or mini-exercises completed during the session.]",
      isPlaceholder: true
    }
  ],

  achievements: [
    {
      id: "ach-1",
      title: "[Add Academic or Technical Achievement]",
      context: "[Add Awarding Body / Event / Semester]",
      date: "[Add Year]",
      description:
        "[Describe the milestone, recognition, or accomplishment here. No achievements have been pre-filled or invented.]",
      isPlaceholder: true
    },
    {
      id: "ach-2",
      title: "[Add Second Achievement / Milestone]",
      context: "[Add Context]",
      date: "[Add Year]",
      description:
        "[Update this slot with honors, competition rankings, scholarship mentions, or personal coding milestones.]",
      isPlaceholder: true
    }
  ]
};
