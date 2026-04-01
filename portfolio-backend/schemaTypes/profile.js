export default {
  name: "profile",
  title: "Profile & Contact",
  type: "document",
  fields: [
    { name: "fullName", title: "Full Name", type: "string" },
    { name: "headline", title: "Hero Headline", type: "string" },
    { name: "bio", title: "Short Bio", type: "text" },
    { name: "location", title: "Location", type: "string" },
    { name: "email", title: "Email Address", type: "string" },
    { name: "phone", title: "Phone Number", type: "string" },
    {
      name: "resume",
      title: "Resume PDF",
      type: "file",
      options: { accept: ".pdf" },
    },
  ],
};
