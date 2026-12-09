import { format } from "date-fns";

const apiData = [
  {
    header: "Inbox",
    fontAwesomeClass: ["fa-solid", "fa-inbox"],
    listItems: [
      {
        title: "Go to the store",
        description: "I must pick up orange and chicken for dinner",
        dueDate: format(new Date(2014, 1, 11), "MM-dd-yyyy"),
        priority: "high",
      },
      {
        title: "Pick up daughter",
        description: "pick up daughter from school",
        dueDate: format(new Date(), "MM-dd-yyyy"),
        priority: "high",
      },
    ],
  },
  {
    header: "Today",
    fontAwesomeClass: ["fa-solid", "fa-sun"],
    listItems: [
      {
        title: "christmas",
        description: "wrap up presents",
        dueDate: format(new Date(2014, 1, 11), "MM-dd-yyyy"),
        priority: "medium",
      },
    ],
  },
  {
    header: "Upcoming",
    fontAwesomeClass: ["fa-solid", "fa-calendar"],
    listItems: [],
  },
  {
    header: "Anytime",
    fontAwesomeClass: ["fa-solid", "fa-house"],
    listItems: [],
  },
  {
    header: "Someday",
    fontAwesomeClass: ["fa-solid", "fa-dog"],
    listItems: [],
  },
];

export default apiData;
