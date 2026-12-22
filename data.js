// Edit this file to update your site. Leave a link as "" to hide it.
const DATA = {
  name: "Kayode Joash Daramola",
  title: "Computer engineer: embedded systems, IoT and web",
  photo: "", // e.g. "me.jpg"
  cv: "",    // e.g. "cv.pdf"
  about: "I'm a Computer Engineering graduate who builds technology to solve real-world problems, with experience in hardware prototyping, IoT, AI-based applications and web development. I'm open to opportunities to collaborate, learn and contribute.",
  projects: [1, 2, 3].map(n => ({
    title: `[Project ${n} name]`,
    summary: "[One sentence on what it does]",
    image: "",   // e.g. "project1.jpg"
    tools: ["[Tool]", "[Tool]"],
    problem: "[The problem]",
    role: "[Your role]",
    solution: "[What you built]",
    results: "[What happened]",
    video: "",   // YouTube embed link (https://www.youtube.com/embed/ID) or "demo.mp4"
    demo: "",
    embed: false, // true shows the live demo inside the page
    code: ""
  })),
  timeline: [
    { when: "[Years]", what: "Bachelor of Computer Engineering", where: "Ahmadu Bello University, Zaria" },
    { when: "[Years]", what: "[Job or internship title]", where: "[Organisation and what you did]" }
  ],
  skills: ["Product design", "Embedded systems engineering", "Front-end development", "Graphic design"],
  certifications: [],
  email: "", github: "https://github.com/Darisco-tech258/", linkedin: "",
  formKey: "" // free access key from web3forms.com
};
