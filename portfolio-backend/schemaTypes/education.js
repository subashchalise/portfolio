export default {
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    { name: "institution", title: "Institution Name", type: "string" },
    { name: "degree", title: "Degree / Certificate", type: "string" },
    {
      name: "startDate",
      title: "Start Date",
      type: "date",
      options: { dateFormat: "YYYY-MM" },
    },
    {
      name: "endDate",
      title: "End Date",
      type: "date",
      options: { dateFormat: "YYYY-MM" },
    },
  ],
};
