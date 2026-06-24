"use strict";

const fallbackData = {
  profile: {
    brand: {
      name: "FLUORINIX",
      domain: "Fluorinix.in",
      tagline: "Innovating Beyond Code",
      motto: "Code | Create | Innovate",
      heroLine: "Building Modern Digital Solutions for Tomorrow's Businesses"
    },
    founder: {
      name: "Megha Ramchandra Gunjale",
      title: "Full-Stack Developer | Software Engineer | Freelance Web Developer",
      titles: [
        "Full-Stack Developer",
        "Software Engineer",
        "Freelance Web Developer",
        "Digital Solutions Builder"
      ],
      profilePhoto: "src/assets/images/profile/megha.jpeg",
      resumePdf: "src/assets/documents/resume/megha_rs.pdf",
      email: "meghagunjale@gmail.com",
      phone: "+91 7249059978",
      whatsapp: "917249059978",
      location: "Karvenagar, Pune, Maharashtra, India",
      mapsQuery: "Karvenagar, Pune, Maharashtra, India"
    },
    summary: "Fluorinix is a modern software development and digital solutions brand founded by Megha Ramchandra Gunjale. The brand delivers scalable, secure, and high-performance digital products for businesses, startups, and individuals through clean engineering, responsive design, performance optimization, and user-focused experiences.",
    objective: "To empower businesses and individuals with innovative, reliable, and future-ready digital solutions that accelerate growth and digital transformation.",
    vision: "To establish Fluorinix as a trusted global technology brand recognized for innovation, technical excellence, and meaningful digital impact.",
    story: "Fluorinix began with a simple engineering belief: ideas deserve digital products that feel reliable, refined, and ready to grow. Megha combines full-stack development, database design, and user-centric thinking to transform concepts into useful software experiences.",
    services: [
      "Full-Stack Web Development",
      "Custom Software Development",
      "Business and Corporate Websites",
      "Portfolio and Personal Branding Websites",
      "Dashboard and Admin Panel Development",
      "E-Commerce Solutions",
      "API Integration and Database Design",
      "UI/UX Design and Optimization",
      "Website Maintenance and Performance Enhancement",
      "Technical Consulting and Digital Solutions"
    ],
    socials: {
      linkedin: "http://www.linkedin.com/in/megha-gunjale-221173362",
      github: "https://github.com/meghagunjale-prog",
      instagram: "https://www.instagram.com/gunjale_megha",
      fiverr: "",
      upwork: ""
    },
    stats: [
      { label: "Core Services", value: 10, suffix: "+" },
      { label: "Featured Projects", value: 3, suffix: "+" },
      { label: "Tech Domains", value: 6, suffix: "+" },
      { label: "Client Focus", value: 100, suffix: "%" }
    ],
    journey: [
      {
        year: "Foundation",
        title: "Fluorinix Brand Launch",
        description: "Created a focused software development identity for full-stack web development, custom software, and digital solutions."
      },
      {
        year: "Engineering",
        title: "Project-First Development",
        description: "Built academic, business, database, and management systems with clean code and scalable architecture."
      },
      {
        year: "Growth",
        title: "Global Freelance Readiness",
        description: "Positioned Fluorinix to serve startups, businesses, and individuals with future-ready web and software products."
      }
    ],
    achievements: [
      "Founded Fluorinix as a modern software development and digital solutions brand.",
      "Built BCA Vault using HTML5, JavaScript, PHP, and MySQL.",
      "Developed SM Tours and Packages using Java and database management.",
      "Established a service portfolio across websites, dashboards, e-commerce, APIs, UI/UX, and maintenance."
    ]
  },
  skills: [
    {
      category: "Frontend",
      description: "Responsive, polished interfaces with strong interaction design.",
      items: [
        { name: "HTML5", level: 92, icon: "fa-brands fa-html5" },
        { name: "CSS3", level: 88, icon: "fa-brands fa-css3-alt" },
        { name: "JavaScript", level: 86, icon: "fa-brands fa-js" },
        { name: "Responsive Design", level: 90, icon: "fa-solid fa-mobile-screen" }
      ]
    },
    {
      category: "Backend",
      description: "Server-side thinking, APIs, and application architecture.",
      items: [
        { name: "PHP", level: 78, icon: "fa-brands fa-php" },
        { name: "Java", level: 80, icon: "fa-brands fa-java" },
        { name: "API Integration", level: 76, icon: "fa-solid fa-plug" },
        { name: "OOP", level: 82, icon: "fa-solid fa-cubes" }
      ]
    },
    {
      category: "Database",
      description: "Reliable data modeling, querying, and management.",
      items: [
        { name: "MySQL", level: 84, icon: "fa-solid fa-database" },
        { name: "MongoDB", level: 68, icon: "fa-solid fa-leaf" },
        { name: "Database Design", level: 82, icon: "fa-solid fa-diagram-project" }
      ]
    },
    {
      category: "Cloud and Delivery",
      description: "Deployment-ready thinking for performance and scalability.",
      items: [
        { name: "AWS", level: 64, icon: "fa-brands fa-aws" },
        { name: "Azure", level: 58, icon: "fa-brands fa-microsoft" },
        { name: "Cloud Computing", level: 68, icon: "fa-solid fa-cloud" },
        { name: "Performance Optimization", level: 80, icon: "fa-solid fa-gauge-high" }
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Kisan Veer Mahavidyalaya, Wai",
      location: "Wai, Maharashtra, India",
      period: "BCA Program",
      highlights: [
        "Computer applications foundation",
        "Software engineering principles",
        "Database management",
        "Web development and programming"
      ],
      achievements: [
        "Developed academic and management system projects using full-stack and database concepts."
      ]
    }
  ],
  projects: [
    {
      id: "bca-vault",
      name: "BCA Vault",
      category: "Academic Platform",
      description: "A web-based academic management platform for organizing and managing educational resources.",
      features: [
        "Educational resource organization",
        "Secure MySQL data storage and retrieval",
        "Object-Oriented Programming based architecture",
        "Maintainable structure for future academic modules"
      ],
      technologies: ["HTML5", "JavaScript", "PHP", "MySQL", "OOP"],
      github: "",
      liveDemo: "",
      timeline: "Academic project",
      status: "Completed",
      images: [],
      videos: []
    },
    {
      id: "sm-tours-packages",
      name: "SM Tours and Packages",
      category: "Travel Management",
      description: "A tours and travel management system created to streamline booking, packages, and operational data.",
      features: [
        "Booking and package management",
        "Structured database integration",
        "Automated operational workflows",
        "Improved data organization and reliability"
      ],
      technologies: ["Java", "Database Management"],
      github: "",
      liveDemo: "",
      timeline: "Academic project",
      status: "Completed",
      images: [],
      videos: []
    },
    {
      id: "fluorinix-portfolio",
      name: "Fluorinix Digital Portfolio",
      category: "Brand Platform",
      description: "A premium animated portfolio platform for presenting Fluorinix services, projects, skills, and client contact channels.",
      features: [
        "Universe of Code visual system",
        "Dynamic JSON-powered content",
        "Portfolio project filters",
        "Dark and light modes",
        "Contact, WhatsApp, and SEO integration"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "SEO"],
      github: "https://github.com/meghagunjale-prog",
      liveDemo: "https://fluorinix.in",
      timeline: "Brand website",
      status: "Active",
      images: ["assets/images/projects/fluorinix-portfolio-reference.jpeg"],
      videos: []
    }
  ],
  experience: [
    {
      type: "Founder",
      role: "Founder and Full-Stack Developer",
      company: "Fluorinix",
      period: "Present",
      location: "Pune, Maharashtra, India",
      summary: "Founded Fluorinix to deliver modern software development, web development, dashboards, API integrations, and digital consulting services.",
      highlights: [
        "Defined a service portfolio for startups, businesses, and individuals.",
        "Created a brand foundation around scalable, secure, and user-focused digital products.",
        "Built public positioning for international freelancing clients and employers."
      ],
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "Java", "MySQL", "UI/UX"]
    },
    {
      type: "Freelancing",
      role: "Freelance Web Developer",
      company: "Independent Projects",
      period: "Ongoing",
      location: "Remote",
      summary: "Develops websites, portfolios, business pages, dashboards, and custom digital systems for practical business use cases.",
      highlights: [
        "Focuses on responsive design and performance.",
        "Builds maintainable data-driven systems.",
        "Supports API integration, database design, and website enhancement."
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "MySQL"]
    },
    {
      type: "Team Project",
      role: "Software Developer",
      company: "Academic and Management Systems",
      period: "Project Work",
      location: "Maharashtra, India",
      summary: "Contributed to academic and business management projects with database-backed application logic and structured workflows.",
      highlights: [
        "Implemented academic resource management in BCA Vault.",
        "Developed travel package management workflows for SM Tours and Packages.",
        "Applied object-oriented and database management principles."
      ],
      technologies: ["PHP", "MySQL", "Java", "Database Management"]
    }
  ],
  certifications: [],
  testimonials: [],
  pricing: [
    {
      name: "Starter",
      tagline: "Perfect for personal and small business pages",
      price: "₹4,999",
      period: "one-time",
      highlight: false,
      features: [
        "Up to 3 pages",
        "Responsive design",
        "Contact form",
        "Basic SEO setup",
        "1 round of revisions",
        "7-day delivery"
      ],
      cta: "Get Started"
    },
    {
      name: "Business",
      tagline: "Full-featured site for growing businesses",
      price: "₹12,999",
      period: "one-time",
      highlight: true,
      badge: "Most Popular",
      features: [
        "Up to 8 pages",
        "Custom UI/UX design",
        "Admin panel or dashboard",
        "Database integration",
        "API / payment integration",
        "SEO + performance optimization",
        "3 rounds of revisions",
        "14-day delivery"
      ],
      cta: "Hire Me"
    },
    {
      name: "E-Commerce",
      tagline: "Complete online store with payments",
      price: "₹19,999",
      period: "one-time",
      highlight: false,
      features: [
        "Product catalog and cart",
        "Payment gateway integration",
        "Order and inventory management",
        "Admin dashboard",
        "Mobile-optimized checkout",
        "SEO ready",
        "Unlimited revisions in scope",
        "21-day delivery"
      ],
      cta: "Start Selling"
    },
    {
      name: "Maintenance",
      tagline: "Ongoing support and updates",
      price: "₹1,999",
      period: "per month",
      highlight: false,
      features: [
        "Monthly content updates",
        "Bug fixes and patches",
        "Performance monitoring",
        "Backup management",
        "Priority email support"
      ],
      cta: "Subscribe"
    }
  ]
};

const state = {
  data: fallbackData,
  activeProjectFilter: "All",
  managerKey: "profile"
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function assetPath(path) {
  if (!path) return "";
  if (/^(https?:|mailto:|tel:|#|\/)/.test(path)) return path;
  if (path.startsWith("src/")) return path;
  if (path.startsWith("assets/")) return `src/${path}`;
  return path;
}

async function loadJson(name) {
  if (window.location.protocol === "file:") return fallbackData[name];

  try {
    const response = await fetch(`src/data/${name}.json`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load ${name}`);
    return response.json();
  } catch (error) {
    return fallbackData[name];
  }
}

async function loadData() {
  const keys = ["profile", "skills", "education", "projects", "experience", "certifications", "testimonials", "pricing"];
  const entries = await Promise.all(keys.map(async (key) => [key, await loadJson(key)]));
  state.data = Object.fromEntries(entries);
}

function icon(className) {
  return `<i class="${className}" aria-hidden="true"></i>`;
}

function renderHero() {
  const { profile } = state.data;
  const { brand, founder, socials } = profile;
  const resume = assetPath(founder.resumePdf);
  const whatsappLink = `https://wa.me/${founder.whatsapp}?text=${encodeURIComponent("Hi Megha, I would like to discuss a project with Fluorinix.")}`;

  $("[data-brand-name]").textContent = brand.name;
  $("[data-brand-title]").textContent = brand.name;
  $("[data-brand-motto]").textContent = brand.motto;
  $("[data-brand-tagline]").textContent = brand.tagline;
  $("[data-hero-summary]").textContent = `${brand.heroLine}. Transforming ideas into scalable, innovative, and impactful digital experiences through technology, creativity, and engineering excellence.`;

  $("#heroActions").innerHTML = `
    <a class="button-primary" href="${whatsappLink}" target="_blank" rel="noreferrer">${icon("fa-solid fa-rocket")} Hire Me</a>
    <a class="button-secondary" href="#portfolio">View Portfolio</a>
    <a class="button-quiet" href="${socials.github}" target="_blank" rel="noreferrer">${icon("fa-brands fa-github")} GitHub</a>
    <a class="button-quiet" href="${socials.linkedin}" target="_blank" rel="noreferrer">${icon("fa-brands fa-linkedin-in")} LinkedIn</a>
    <a class="button-quiet" href="${resume || "#resume"}">${icon("fa-solid fa-file-pdf")} Resume</a>
  `;

  $("#profileMedia").innerHTML = founder.profilePhoto
    ? `<img src="${assetPath(founder.profilePhoto)}" alt="${escapeHtml(founder.name)} profile photo" loading="eager" />`
    : `<div class="profile-avatar" aria-label="${escapeHtml(founder.name)}">
        <span>M</span>
        <small>${escapeHtml(founder.name)}</small>
        <div class="profile-photo-prompt">
          <i class="fa-solid fa-camera" aria-hidden="true"></i>
          <span>Add a profile photo</span>
          <small>Update <code>founder.profilePhoto</code> in Portfolio Studio with your image path</small>
        </div>
       </div>`;

  $("#statsGrid").innerHTML = profile.stats
    .map((stat) => `<div class="stat-tile" data-counter="${stat.value}" data-suffix="${escapeHtml(stat.suffix)}"><strong>0${escapeHtml(stat.suffix)}</strong><span>${escapeHtml(stat.label)}</span></div>`)
    .join("");
}

function renderAbout() {
  const { profile } = state.data;
  $("#aboutGrid").innerHTML = `
    <article class="glass-panel reveal">
      <p>${escapeHtml(profile.summary)}</p>
      <div class="mission-grid">
        <div><span>Mission</span><p>${escapeHtml(profile.objective)}</p></div>
        <div><span>Vision</span><p>${escapeHtml(profile.vision)}</p></div>
      </div>
    </article>
    <article class="glass-panel reveal founder-story-card">
      <h3>Founder Story</h3>
      <div class="founder-story-body" id="founderStoryBody">
        <p>${escapeHtml(profile.story)}</p>
        ${profile.achievements && profile.achievements.length ? `
          <h4 style="margin:1rem 0 0.5rem;color:var(--green);font-size:0.96rem;">Key Achievements</h4>
          <ul style="margin:0;padding-left:1.1rem;color:var(--muted);line-height:1.7;">
            ${profile.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
          </ul>` : ""}
      </div>
      <button class="founder-story-toggle" id="founderStoryToggle" type="button" aria-expanded="false">
        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i> View More
      </button>
    </article>
  `;

  const storyBody = $("#founderStoryBody");
  const toggleBtn = $("#founderStoryToggle");
  toggleBtn.addEventListener("click", () => {
    const expanded = storyBody.classList.toggle("is-expanded");
    toggleBtn.setAttribute("aria-expanded", String(expanded));
    toggleBtn.innerHTML = expanded
      ? `<i class="fa-solid fa-chevron-up" aria-hidden="true"></i> View Less`
      : `<i class="fa-solid fa-chevron-down" aria-hidden="true"></i> View More`;
  });

  $("#serviceCloud").innerHTML = profile.services.map((service) => `<span>${escapeHtml(service)}</span>`).join("");
  $("#journeyTimeline").innerHTML = profile.journey
    .map((item) => `
      <article class="timeline-item">
        <span>${escapeHtml(item.year)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `)
    .join("");
}

function renderSkills() {
  const { skills } = state.data;
  $("#skillsGrid").innerHTML = skills
    .map((group) => `
      <article class="skill-group reveal">
        <p class="eyebrow">${escapeHtml(group.category)}</p>
        <h3>${escapeHtml(group.description)}</h3>
        <div class="skill-list">
          ${group.items.map((skill) => `
            <div class="skill-row">
              <div class="skill-row-top">
                <span class="skill-icon">${icon(skill.icon)}</span>
                <strong>${escapeHtml(skill.name)}</strong>
                <span class="skill-meter">${skill.level}</span>
              </div>
              <div class="progress-track" aria-hidden="true"><span data-width="${skill.level}%"></span></div>
            </div>
          `).join("")}
        </div>
      </article>
    `)
    .join("");
}

function projectVisual(project) {
  return `
    <div class="project-fallback" aria-label="${escapeHtml(project.name)} preview">
      <span>${escapeHtml(project.category)}</span>
      <code>&lt;${escapeHtml(project.name.replace(/\s+/g, ""))} /&gt;</code>
      <div class="code-lines">
        ${project.technologies.slice(0, 4).map((tech) => `<i>${escapeHtml(tech)}</i>`).join("")}
      </div>
    </div>
  `;
}

function renderProjectFilters() {
  const { projects } = state.data;
  const filters = ["All", ...new Set(projects.flatMap((project) => project.technologies))];
  $("#projectFilters").innerHTML = filters
    .map((filter) => `<button class="filter-pill ${filter === state.activeProjectFilter ? "active" : ""}" type="button" data-filter="${escapeHtml(filter)}">${escapeHtml(filter)}</button>`)
    .join("");

  $$("#projectFilters .filter-pill").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeProjectFilter = button.dataset.filter;
      renderPortfolio();
    });
  });
}

function renderPortfolio() {
  renderProjectFilters();
  const { projects } = state.data;
  const filtered = state.activeProjectFilter === "All"
    ? projects
    : projects.filter((project) => project.technologies.includes(state.activeProjectFilter));

  $("#portfolioGrid").innerHTML = filtered
    .map((project) => {
      const image = project.images && project.images[0] ? assetPath(project.images[0]) : "";
      return `
        <article class="project-card reveal">
          <button class="project-media" type="button" data-project="${escapeHtml(project.id)}">
            ${image ? `<img src="${image}" alt="${escapeHtml(project.name)} project preview" loading="lazy" />` : projectVisual(project)}
          </button>
          <div class="project-body">
            <div>
              <p class="eyebrow">${escapeHtml(project.category)}</p>
              <h3>${escapeHtml(project.name)}</h3>
              <p>${escapeHtml(project.description)}</p>
            </div>
            <div class="tech-tags">${project.technologies.map((tech) => `<span>${escapeHtml(tech)}</span>`).join("")}</div>
            <div class="project-actions">
              <button class="button-secondary small" type="button" data-project="${escapeHtml(project.id)}">View Details</button>
              ${project.github ? `<a class="icon-link" href="${project.github}" target="_blank" rel="noreferrer">${icon("fa-brands fa-github")} Repo</a>` : ""}
              ${project.liveDemo ? `<a class="icon-link" href="${project.liveDemo}" target="_blank" rel="noreferrer">${icon("fa-solid fa-arrow-up-right-from-square")} Live</a>` : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  $$("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProjectModal(button.dataset.project));
  });
  observeReveals();
}

function openProjectModal(projectId) {
  const project = state.data.projects.find((item) => item.id === projectId);
  if (!project) return;

  const images = project.images && project.images.length
    ? project.images.map((image) => `<img src="${assetPath(image)}" alt="${escapeHtml(project.name)} gallery item" loading="lazy" />`).join("")
    : projectVisual(project);

  const videos = project.videos && project.videos.length
    ? `<div class="video-stack">${project.videos.map((video) => `<video src="${assetPath(video)}" controls preload="metadata"></video>`).join("")}</div>`
    : "";

  const modal = $("#projectModal");
  modal.innerHTML = `
    <article class="project-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(project.name)} details">
      <button class="icon-button modal-close" type="button" aria-label="Close project details">${icon("fa-solid fa-xmark")}</button>
      <p class="eyebrow">${escapeHtml(project.category)}</p>
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="modal-media-grid">${images}</div>
      ${videos}
      <div class="modal-columns">
        <div>
          <h4>Features</h4>
          <ul>${project.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>Timeline</h4>
          <p>${escapeHtml(project.timeline)}</p>
          <h4>Status</h4>
          <p>${escapeHtml(project.status)}</p>
        </div>
      </div>
    </article>
  `;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  $(".modal-close", modal).addEventListener("click", closeProjectModal);
}

function closeProjectModal() {
  const modal = $("#projectModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = "";
}

function renderExperience() {
  $("#experienceTimeline").innerHTML = state.data.experience
    .map((item, index) => `
      <article class="experience-item reveal">
        <div class="experience-marker">${icon(index === 0 ? "fa-solid fa-rocket" : "fa-solid fa-briefcase")}</div>
        <div class="experience-content">
          <p class="eyebrow">${escapeHtml(item.type)} | ${escapeHtml(item.period)}</p>
          <h3>${escapeHtml(item.role)}</h3>
          <span>${escapeHtml(item.company)} | ${escapeHtml(item.location)}</span>
          <p>${escapeHtml(item.summary)}</p>
          <ul>${item.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join("")}</ul>
          <div class="tech-tags">${item.technologies.map((tech) => `<span>${escapeHtml(tech)}</span>`).join("")}</div>
        </div>
      </article>
    `)
    .join("");
}

function renderEducation() {
  const educationColumn = `
    <div class="education-column reveal">
      ${state.data.education.map((item) => `
        <article class="education-card">
          <div class="education-icon">${icon("fa-solid fa-graduation-cap")}</div>
          <p class="eyebrow">${escapeHtml(item.period)}</p>
          <h3>${escapeHtml(item.degree)}</h3>
          <span>${escapeHtml(item.institution)}</span>
          <p>${escapeHtml(item.location)}</p>
          <div class="tech-tags">${item.highlights.map((highlight) => `<span>${escapeHtml(highlight)}</span>`).join("")}</div>
        </article>
      `).join("")}
    </div>
  `;

  const certificateColumn = `
    <div class="education-column reveal">
      ${state.data.certifications.length
        ? state.data.certifications.map((certificate) => `
          <article class="education-card">
            <p class="eyebrow">${escapeHtml(certificate.issuer)}</p>
            <h3>${escapeHtml(certificate.name)}</h3>
            <p>${escapeHtml(certificate.date)}</p>
            ${certificate.document ? `<a class="icon-link" href="${assetPath(certificate.document)}">${icon("fa-solid fa-download")} Certificate</a>` : ""}
          </article>
        `).join("")
        : `<article class="education-card"><p class="eyebrow">Certificates</p><h3>Verified certificate archive</h3><p>Professional certificates are reserved for verified public records.</p></article>`}
    </div>
  `;

  $("#educationGrid").innerHTML = educationColumn + certificateColumn;
}

function rating(value = 5) {
  return `<div class="rating" aria-label="${value} star rating">${Array.from({ length: 5 }, (_, index) => icon(index < value ? "fa-solid fa-star" : "fa-regular fa-star")).join("")}</div>`;
}

function renderTestimonials() {
  const target = $("#testimonialsGrid");
  if (!state.data.testimonials.length) {
    target.innerHTML = `<div class="testimonial-empty reveal">${rating(5)}<p>Client review space is reserved for verified public feedback.</p></div>`;
    return;
  }

  target.innerHTML = `
    <div class="testimonial-grid">
      ${state.data.testimonials.map((testimonial) => `
        <article class="testimonial-card reveal">
          ${rating(testimonial.rating)}
          <p>${escapeHtml(testimonial.review)}</p>
          <strong>${escapeHtml(testimonial.name)}</strong>
          <span>${escapeHtml(testimonial.role)}</span>
        </article>
      `).join("")}
    </div>
  `;
}

function renderResume() {
  const { profile, education, experience, skills } = state.data;
  const resume = assetPath(profile.founder.resumePdf);
  const topSkills = skills.flatMap((group) => group.items.map((item) => item.name)).slice(0, 14);

  $("#resumeLayout").innerHTML = `
    <div class="resume-actions">
      ${resume
        ? `<a class="button-primary" href="${resume}" download>${icon("fa-solid fa-download")} Download PDF</a>`
        : `<button class="button-secondary" disabled type="button">${icon("fa-solid fa-file-pdf")} Resume PDF Pending</button>`}
      <button class="button-quiet" id="printResume" type="button">${icon("fa-solid fa-print")} Print</button>
    </div>
    <article class="resume-sheet">
      <header>
        <div>
          <p class="eyebrow">${escapeHtml(profile.brand.name)}</p>
          <h3>${escapeHtml(profile.founder.name)}</h3>
          <span>${escapeHtml(profile.founder.title)}</span>
        </div>
        <div class="resume-contact">
          <a href="mailto:${profile.founder.email}">${escapeHtml(profile.founder.email)}</a>
          <a href="tel:${profile.founder.phone.replace(/\s+/g, "")}">${escapeHtml(profile.founder.phone)}</a>
          <span>${escapeHtml(profile.founder.location)}</span>
        </div>
      </header>
      <section><h4>Profile</h4><p>${escapeHtml(profile.summary)}</p></section>
      <section><h4>Core Skills</h4><div class="tech-tags">${topSkills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div></section>
      <section>
        <h4>Experience</h4>
        ${experience.map((item) => `<div class="resume-entry"><strong>${escapeHtml(item.role)}</strong><span>${escapeHtml(item.company)} | ${escapeHtml(item.period)}</span><p>${escapeHtml(item.summary)}</p></div>`).join("")}
      </section>
      <section>
        <h4>Education</h4>
        ${education.map((item) => `<div class="resume-entry"><strong>${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.institution)}</span></div>`).join("")}
      </section>
    </article>
  `;
  $("#printResume").addEventListener("click", () => window.print());
}

function renderManager() {
  const keys = ["profile", "projects", "skills", "experience", "education", "certifications", "testimonials"];
  const activePayload = JSON.stringify(state.data[state.managerKey], null, 2);

  $("#managerShell").innerHTML = `
    <div class="manager-tabs">
      ${keys.map((key) => `<button class="filter-pill ${key === state.managerKey ? "active" : ""}" type="button" data-manager-key="${key}">${key}</button>`).join("")}
    </div>
    <textarea class="json-editor" id="jsonEditor" spellcheck="false" aria-label="${state.managerKey} JSON editor">${escapeHtml(localStorage.getItem(`fluorinix-data-${state.managerKey}`) || activePayload)}</textarea>
    <div class="manager-actions">
      <span id="managerStatus">Ready</span>
      <button class="button-secondary small" type="button" id="saveDraft">Save Draft</button>
      <button class="button-primary small" type="button" id="exportJson">${icon("fa-solid fa-download")} Export JSON</button>
    </div>
  `;

  $$("[data-manager-key]").forEach((button) => {
    button.addEventListener("click", () => {
      state.managerKey = button.dataset.managerKey;
      renderManager();
    });
  });

  $("#saveDraft").addEventListener("click", () => {
    const editor = $("#jsonEditor");
    const status = $("#managerStatus");
    try {
      JSON.parse(editor.value);
      localStorage.setItem(`fluorinix-data-${state.managerKey}`, editor.value);
      status.textContent = "Saved locally";
    } catch (error) {
      status.textContent = `Invalid JSON: ${error.message}`;
    }
  });

  $("#exportJson").addEventListener("click", () => {
    const editor = $("#jsonEditor");
    const status = $("#managerStatus");
    try {
      const payload = JSON.parse(editor.value);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${state.managerKey}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      status.textContent = "Exported JSON";
    } catch (error) {
      status.textContent = `Invalid JSON: ${error.message}`;
    }
  });
}

function renderContact() {
  const { profile } = state.data;
  const { founder, socials } = profile;
  const whatsappLink = `https://wa.me/${founder.whatsapp}?text=${encodeURIComponent("Hi Megha, I found Fluorinix and would like to discuss a project.")}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(founder.mapsQuery)}&output=embed`;

  $("#contactGrid").innerHTML = `
    <form class="contact-form reveal" id="contactForm">
      <label>Name<input name="name" required type="text" /></label>
      <label>Email<input name="email" required type="email" /></label>
      <label>Budget / Scope<input name="budget" type="text" /></label>
      <label>Message<textarea name="message" required rows="5"></textarea></label>
      <button class="button-primary" type="submit">${icon("fa-solid fa-paper-plane")} Send Inquiry</button>
    </form>
    <div class="contact-panel reveal">
      <a class="contact-link" href="${whatsappLink}" target="_blank" rel="noreferrer">${icon("fa-brands fa-whatsapp")} WhatsApp<span>${escapeHtml(founder.phone)}</span></a>
      <a class="contact-link" href="mailto:${founder.email}">${icon("fa-solid fa-envelope")} Email<span>${escapeHtml(founder.email)}</span></a>
      <a class="contact-link" href="tel:${founder.phone.replace(/\s+/g, "")}">${icon("fa-solid fa-phone")} Phone<span>${escapeHtml(founder.phone)}</span></a>
      <a class="contact-link" href="${socials.instagram}" target="_blank" rel="noreferrer">${icon("fa-brands fa-instagram")} Instagram<span>@gunjale_megha</span></a>
      <iframe class="map-frame" src="${mapSrc}" title="Fluorinix location map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  `;

  $("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project inquiry for ${profile.brand.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\nBudget: ${formData.get("budget")}\n\n${formData.get("message")}`
    );
    window.location.href = `mailto:${founder.email}?subject=${subject}&body=${body}`;
  });
}

function renderFooter() {
  const { profile } = state.data;
  $("#siteFooter").innerHTML = `
    <div>
      <strong>${escapeHtml(profile.brand.name)}</strong>
      <span>${escapeHtml(profile.brand.tagline)}</span>
    </div>
    <div class="footer-links">
      <a href="${profile.socials.github}" target="_blank" rel="noreferrer" aria-label="GitHub">${icon("fa-brands fa-github")}</a>
      <a href="${profile.socials.linkedin}" target="_blank" rel="noreferrer" aria-label="LinkedIn">${icon("fa-brands fa-linkedin-in")}</a>
      <a href="mailto:${profile.founder.email}" aria-label="Email">${icon("fa-solid fa-envelope")}</a>
    </div>
    <p>Copyright ${new Date().getFullYear()} Fluorinix. All rights reserved.</p>
  `;
}

function initTypewriter() {
  const words = state.data.profile.founder.titles;
  const target = $("#typewriter");
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = words[wordIndex % words.length];
    target.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex += 1;
      window.setTimeout(tick, 68);
      return;
    }

    if (!deleting && charIndex === word.length) {
      deleting = true;
      window.setTimeout(tick, 1300);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(tick, 42);
      return;
    }

    deleting = false;
    wordIndex += 1;
    window.setTimeout(tick, 200);
  }

  tick();
}

function initCounters() {
  const counters = $$("[data-counter]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const tile = entry.target;
      const target = Number(tile.dataset.counter || 0);
      const suffix = tile.dataset.suffix || "";
      const output = $("strong", tile);
      const start = performance.now();
      const duration = 1200;

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        output.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      observer.unobserve(tile);
    });
  }, { threshold: 0.45 });

  counters.forEach((counter) => observer.observe(counter));
}

let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const progressBar = $(".progress-track span", entry.target);
          if (progressBar) progressBar.style.width = progressBar.dataset.width;
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }

  $$(".reveal:not(.is-visible)").forEach((element) => revealObserver.observe(element));
}

function initTheme() {
  const storedTheme = localStorage.getItem("fluorinix-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = storedTheme || (prefersLight ? "light" : "dark");
  document.documentElement.classList.toggle("dark", theme === "dark");
  $("#themeToggle i").className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";

  $("#themeToggle").addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("fluorinix-theme", isDark ? "dark" : "light");
    $("#themeToggle i").className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });
}

function initMenu() {
  const menuButton = $("#menuToggle");
  const mobileNav = $("#mobileNav");
  menuButton.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
    $("i", menuButton).className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });

  $$("#mobileNav a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      $("i", menuButton).className = "fa-solid fa-bars";
    });
  });
}

function initStars() {
  const canvas = $("#starCanvas");
  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let stars = [];
  const pointer = { x: -9999, y: -9999 };

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.min(115, Math.floor(width / 11)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      speed: Math.random() * 0.22 + 0.05,
      alpha: Math.random() * 0.6 + 0.25
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    stars.forEach((star, index) => {
      star.y += star.speed;
      if (star.y > height + 8) {
        star.y = -8;
        star.x = Math.random() * width;
      }

      context.beginPath();
      context.fillStyle = `rgba(248, 249, 250, ${star.alpha})`;
      context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      context.fill();

      for (let next = index + 1; next < stars.length; next += 1) {
        const other = stars[next];
        const distance = Math.hypot(star.x - other.x, star.y - other.y);
        if (distance < 92) {
          context.strokeStyle = `rgba(10, 189, 198, ${0.12 - distance / 900})`;
          context.lineWidth = 0.8;
          context.beginPath();
          context.moveTo(star.x, star.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      const pointerDistance = Math.hypot(star.x - pointer.x, star.y - pointer.y);
      if (pointerDistance < 170) {
        context.strokeStyle = `rgba(0, 217, 93, ${0.45 - pointerDistance / 380})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(star.x, star.y);
        context.lineTo(pointer.x, pointer.y);
        context.stroke();
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  resize();
  draw();
}

function initCodeParticles() {
  const signals = [
    "const future = build();",
    "<HTML />",
    "{ API }",
    "SELECT growth FROM ideas;",
    "launch static site",
    "class Fluorinix",
    "async innovate()",
    "deploy: global"
  ];
  $("#codeParticles").innerHTML = signals
    .map((text, index) => {
      const left = 8 + ((index * 13) % 82);
      const top = 12 + ((index * 17) % 74);
      return `<span class="code-particle" style="left:${left}%;top:${top}%;animation-delay:${index * 0.9}s">${escapeHtml(text)}</span>`;
    })
    .join("");
}

function renderPricing() {
  const plans = state.data.pricing || [];
  const whatsappBase = `https://wa.me/${state.data.profile.founder.whatsapp}?text=`;
  $("#pricingGrid").innerHTML = plans
    .map((plan) => `
      <article class="pricing-card reveal${plan.highlight ? " pricing-featured" : ""}">
        ${plan.badge ? `<span class="pricing-badge">${escapeHtml(plan.badge)}</span>` : ""}
        <p class="eyebrow">${escapeHtml(plan.name)}</p>
        <div class="pricing-price">
          <strong>${escapeHtml(plan.price)}</strong>
          <span>${escapeHtml(plan.period)}</span>
        </div>
        <p class="pricing-tagline">${escapeHtml(plan.tagline)}</p>
        <ul class="pricing-features">
          ${plan.features.map((f) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${escapeHtml(f)}</li>`).join("")}
        </ul>
        <a class="button-${plan.highlight ? "primary" : "secondary"}" href="${whatsappBase}${encodeURIComponent(`Hi Megha, I'm interested in the ${plan.name} package from Fluorinix.`)}" target="_blank" rel="noreferrer">
          <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ${escapeHtml(plan.cta)}
        </a>
      </article>
    `)
    .join("");
  observeReveals();
}

function renderAll() {
  renderHero();
  renderAbout();
  renderSkills();
  renderPortfolio();
  renderExperience();
  renderEducation();
  renderTestimonials();
  renderPricing();
  renderResume();
  renderManager();
  renderContact();
  renderFooter();
  observeReveals();
  initCounters();
}

document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  initMenu();
  initStars();
  initCodeParticles();
  await loadData();
  renderAll();
  initTypewriter();
  window.setTimeout(() => $("#loader").classList.add("is-hidden"), 900);
});

document.addEventListener("click", (event) => {
  if (event.target === $("#projectModal")) closeProjectModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("#projectModal").classList.contains("is-open")) {
    closeProjectModal();
  }
});
