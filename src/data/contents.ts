export const Bio = {
  name: "Istvan Biczyk",
  roles: ["Full-stack Web Developer", "Software Developer"],
  description:
    "I build websites for businesses and custom software for teams. I work directly with you, from the first sketch to launch and ongoing support. I’m also open to full-time development roles.",
  email: "stevebiczyk@gmail.com",
  github: "https://github.com/stevebiczyk",
  linkedin: "https://www.linkedin.com/in/istvan-biczyk/",
  twitter: "https://twitter.com/BiczykSteve",

  // Both uppercase and lowercase keys for CV link
  CV: "https://drive.google.com/file/d/1_mIiZx4S_oibiHr5biiUL5i75qpZ5kCC/view",
  // cv: "https://drive.google.com/file/d/1_mIiZx4S_oibiHr5biiUL5i75qpZ5kCC/view",
};

export const skills = [
  {
    id: 1,
    title: "Frontend",
    skills: [
      {
        name: "React Js",
        image: "/images/skills/react.svg",
      },
      {
        name: "Redux",
        image: "/images/skills/redux.svg",
      },
      {
        name: "Next Js",
        image: "/images/skills/next-js.svg",
      },
      // {
      //   name: "Astro",
      //   image: "/astro.svg",
      // },
      {
        name: "HTML",
        image: "/images/skills/html.svg",
      },
      {
        name: "CSS",
        image: "/images/skills/css.svg",
      },
      {
        name: "JavaScript",
        image: "/images/skills/javascript.svg",
      },
      {
        name: "TypeScript",
        image: "/images/skills/typescript.svg",
      },
      {
        name: "Bootstrap",
        image: "/images/skills/bootstrap.svg",
      },
      {
        name: "Tailwind CSS",
        image: "/images/skills/tailwind-css.svg",
      },
      {
        name: "Material UI",
        image: "/images/skills/material-ui.svg",
      },
    ],
  },
  {
    id: 2,
    title: "Backend",
    skills: [
      {
        name: "Node Js",
        image: "/images/skills/node-js.svg",
      },
      {
        name: "Express Js",
        image: "/images/skills/express.svg",
      },
      {
        name: "jQuery",
        image: "/images/skills/jquery.svg",
      },
      {
        name: "GraphQl",
        image: "/images/skills/graphql.svg",
      },
      {
        name: "Python",
        image: "/images/skills/python.svg",
      },
      {
        name: "Flask",
        image: "/images/skills/flask.svg",
      },
      {
        name: "Django",
        image: "/images/skills/django.svg",
      },
      {
        name: "MySQL",
        image: "/images/skills/mysql.svg",
      },
      {
        name: "Postgresql",
        image: "/images/skills/postgresql.svg",
      },
      {
        name: "MongoDB",
        image: "/images/skills/mongodb.svg",
      },
      {
        name: "Firebase",
        image: "/images/skills/firebase.svg",
      },
    ],
  },

  {
    id: 3,
    title: "Others",
    skills: [
      {
        name: "Git",
        image: "/images/skills/git.svg",
      },
      {
        name: "GitHub",
        image: "/images/skills/github.svg",
      },
      {
        name: "Docker",
        image: "/images/skills/docker.svg",
      },
      {
        name: "AWS",
        image: "/images/skills/aws.svg",
      },
      {
        name: "Heroku",
        image: "/images/skills/heroku.svg",
      },
      {
        name: "Netlify",
        image: "/images/skills/netlify.svg",
      },
      {
        name: "VS Code",
        image: "/images/skills/vs-code.svg",
      },
      {
        name: "Postman",
        image: "/images/skills/postman.svg",
      },
      {
        name: "Figma",
        image: "/images/skills/figma.svg",
      },
      {
        name: "Stripe",
        image: "/images/skills/stripe.svg",
      },
      {
        name: "Jest",
        image: "/images/skills/jest.svg",
      },
      {
        name: "PlayWright",
        image: "/images/skills/playwright.svg",
      },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: "",
    role: "Freelance Full Stack Developer",
    company: "",
    date: "Aug 2023 - Present Day",
    desc: "Working on Full Stack and Front End projects for various clients",
    skills: [
      "ReactJS",
      "Redux",
      "NodeJs",
      "Material UI",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: "/images/education/code-institute.svg",
    school: "The Code Institute, Dublin, Ireland",
    date: "July 2022 - August 2023",
    grade: "Pass",
    desc: "I studied full-stack web development with JavaScript, React, Python, Flask and Django, including database design, version control and deployment.",
    qual: " Diploma in Full Stack Web Development",
  },
  {
    id: 1,
    img: "/images/education/barhacs.png",
    darkLogoBackground: true,
    school: "Barhacs & Co Education and Exam Centre, Budapest",
    date: "Sept 2001 - Feb 2003",
    grade: "Pass with Merit",
    desc: "I completed my higher education at Barhacs & Co Education and Exam Centre, where I studied software development and computer studies. I graduated with a grade of Pass with Merit.",
    qual: "Higher National Diploma in Software Development and Computer Studies",
  },
  {
    id: 2,
    img: "/images/education/petrik.png",
    school: "Petrik Lajos High School of Chemistry, Budapest",
    date: "Sept 1992 - June 1997",
    grade: "Pass",
    desc: "I completed my middle education at Petrik Lajos High School of Chemistry, where I studied chemistry, biology, physics, mathematics, and computer science. I graduated with a grade of Pass.",
    qual: "High School Diploma",
  },
];

export const projects = [
  {
    id: 0,
    title: "Crown Clothing",
    date: "Jun 2023 - Jul 2023",
    description:
      "Crown Clothing is a React storefront where shoppers can browse collections, sign in with Firebase and manage a persistent shopping cart. The checkout updates quantities and order totals as items change.",
    image: "/images/projects/crown-clothing-1.png",
    tags: [
      "JavaScript",
      "React",
      "Vite",
      "React Router",
      "Redux",
      "Redux Persist",
      "Firebase",
      "styled-components",
    ],
    category: "web app",
    github: "https://github.com/stevebiczyk/crwn-clothing",
    webapp: "https://crown-clothing-ib.netlify.app",
  },
  {
    id: 1,
    title: "Django BnB",
    date: "Jun 2023 - Jul 2023",
    description:
      "DjangoBnB is a full-stack Airbnb-style web application built with Next.js on the frontend and Django on the backend, designed to replicate real-world booking platform functionality.\n\nThe application supports user authentication, property listings, dynamic availability, and a clean, responsive booking experience. The frontend is built with modern React patterns using Next.js for fast page loads and SEO-friendly rendering, while the backend exposes a RESTful API powered by Django to handle business logic, data persistence, and authentication.\n\nThis project demonstrates my ability to design and integrate a decoupled frontend and backend architecture, manage API communication, and build production-style features such as authentication flows, data validation, and scalable data models.",
    tags: [
      "Next.js",
      "TypeScript",
      "React 19",
      "Tailwind",
      "Zustand",
      "Socket.IO",
      "Django 5",
      "Django REST Framework",
      "PostgreSQL",
      "Docker",
      "JWT Auth",
      "Daphne",
      "Pillow",
    ],
    category: "web app",
    github: "https://github.com/stevebiczyk/djangobnb",
  },
  {
    id: 2,
    title: "RecipeShare",
    date: "Jun 2023 - Jul 2023",
    description:
      "RecipeShare is a full-stack social media web application that allows users to discover, share, and engage with recipes in a community-driven environment.\n\nRegistered users can create and publish recipes, search and filter content, follow other users, vote on recipes, and participate in discussions through comments. The platform supports full user authentication and profile management, enabling users to build a presence within the community while discovering new culinary inspiration.\n\nThe project focuses on delivering a responsive, user-friendly experience across devices and demonstrates the implementation of real-world social features such as user feeds, voting systems, follower relationships, and CRUD workflows backed by a REST API.",
    image: "/images/projects/recipeshare-responsive.png",
    tags: ["JavaScript", "REST API"],
    category: "web app",
    github: "https://github.com/stevebiczyk/pp5-recipe-share-sb",
    webapp: "https://recipe-share-sb-38760b27e610.herokuapp.com/",
  },
  {
    id: 3,
    title: "Flask Blog App",
    date: "Apr 2023 - May 2023",
    description:
      "A feature-rich blogging platform demonstrating proficiency in full-stack development, database design, and RESTful API architecture. The application includes user authentication with session management, a sophisticated tagging system using many-to-many relationships, full-text search across posts, and a nested comment system.\n\nKey technical implementations include PostgreSQL database optimization with indexing, server-side rendering with Jinja2 templates, client-side interactivity with vanilla JavaScript, and responsive design following mobile-first principles. Security features include bcrypt password hashing, parameterized SQL queries to prevent injection, and CSRF protection.",
    tags: ["Python", "Flask", "PostgreSQL", "JavaScript"],
    category: "web app",
    github: "https://github.com/stevebiczyk/flask-blog-app",
  },
];

export const TimeLineData = [
  { year: 2001, text: "Started my software development journey" },
  {
    year: 2003,
    text: "Completed my National Higher Diploma at the Barhacs Study and Exam Centre",
  },
  { year: 2004, text: "Worked as IT Support Technician" },
  { year: 2023, text: "Completed my Diploma at the Code Institute" },
  { year: 2024, text: "Worked as a freelance web developer" },
];
