export default {
  name: "certification",
  title: "Certifications",
  type: "document",
  fields: [
    { name: "title", title: "Certification Name", type: "string" },
    { name: "issuer", title: "Issuing Organization", type: "string" },
    { name: "dateEarned", title: "Date Earned", type: "date" },
    { name: "credentialUrl", title: "Credential URL", type: "url" },
  ],
};
