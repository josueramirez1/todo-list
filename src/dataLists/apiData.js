const apiData = [
  {
    title: "Inbox",
    fontAwesomeClass: ["fa-solid", "fa-inbox"],
    listItems: ["Go to the store", "clean dishes"],
  },
  {
    title: "Today",
    fontAwesomeClass: [, "fa-solid", "fa-sun"],
    listItems: ["turkey time!"],
  },
  {
    title: "Upcoming",
    fontAwesomeClass: ["fa-solid", "fa-calendar"],
    listItems: [],
  },
  {
    title: "Anytime",
    fontAwesomeClass: ["fa-solid", "fa-house"],
    listItems: [],
  },
  {
    title: "Someday",
    fontAwesomeClass: ["fa-solid", "fa-dog"],
    listItems: [],
  },
];

apiData.forEach((obj) =>
  localStorage.setItem(obj.title, JSON.stringify(obj.listItems)),
);

export default apiData;
