import { useState } from "react";
import "./App.css";
import profileImage from "./assets/profile.jpg";

const content = {
  en: {
    nav: [
      "Home",
      "About",
      "Skills",
      "Projects",
      "Research",
      "Certifications",
      "Education",
      "CV",
      "Contact",
    ],
    greeting: "Hello, I'm",
    role: "Informatics Engineering Student | Web Developer | Cybersecurity Enthusiast",
    description:
      "I build modern, responsive web applications and enjoy turning ideas into practical digital solutions.",
    viewProjects: "View My Projects",
    contactMe: "Contact Me",
    aboutTitle: "About Me",
    about: [
      "I am an Informatics Engineering student at Universitas Muhammadiyah Purwokerto, currently focused on developing my skills in web development and software engineering.",
      "I enjoy building practical applications and learning by working on real projects. My experience includes frontend development, backend development, databases, and full-stack web applications.",
      "I am also developing my knowledge of cybersecurity, information security awareness, networking, and digital forensics while continuing to strengthen my software development skills.",
    ],
    skillsTitle: "Technical Skills",
    skills: [
      {
        title: "Frontend Development",
        text: "HTML · CSS · JavaScript · React",
      },
      {
        title: "Backend Development",
        text: "PHP · Node.js · REST APIs",
      },
      {
        title: "Databases",
        text: "MySQL · PostgreSQL · Prisma",
      },
      {
        title: "Development Tools",
        text: "Git · GitHub · VS Code · Vite",
      },
      {
        title: "Cybersecurity Foundations",
        text: "Security Awareness · Networking Fundamentals · Digital Forensics (Learning)",
      },
    ],
    projectsTitle: "Featured Projects",
    projects: [
      {
        title: "English Learning Platform",
        description:
          "An educational platform featuring learning videos, quizzes, categories, and interactive content for young learners.",
        tech: "React · Node.js · PostgreSQL · Prisma",
        github: "https://github.com/Agadouf/guru-siap-ngajar",
        demo: "https://guru-siap-ngajar-front.vercel.app/",
      },
      {
        title: "Quran Website",
        description:
          "A Quran web application for browsing surahs, searching content, and listening to Quran recitations.",
        tech: "React · TypeScript · Vite · Supabase",
        github: "https://github.com/Agadouf/quran_app",
        demo: "https://quran-app-alzain.vercel.app/",
      },
      {
        title: "Agadouf Shop",
        description:
          "An e-commerce application featuring product browsing, authentication, shopping cart functionality, and product management.",
        tech: "HTML · CSS · JavaScript · PHP · MySQL",
        github: "https://github.com/Agadouf/Agadouf-Shop",
        demo: "https://iphone-shop.infinityfreeapp.com",
      },
      {
        title: "Alawlama Training Center",
        description:
          "A web-based management system designed to organize training center operations and manage information.",
        tech: "PHP · MySQL · HTML · CSS · JavaScript",
        github:
          "https://github.com/Agadouf/alawlama-training-center-management-system",
        demo: "https://alawlama.ifree.page/login.php",
      },
    ],
    github: "GitHub",
    liveDemo: "Live Demo",
    researchTitle: "Research Experience",
    researchStatus: "Research in Progress",
    researchRole: "Undergraduate Researcher & First Author",
    researchName:
      "Information Security Knowledge, Risk Perception, and Secure Behaviour among University Students: Associations with Scenario-Based Performance",
    researchDescription:
