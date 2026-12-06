import { format } from "date-fns";

const apiData = [
  {
    title: "Inbox",
    fontAwesomeClass: ["fa-solid", "fa-inbox"],
    listItems: [
      {
        item: "Go to the store",
        deadlineDay: format(new Date(2014, 1, 11), "MM-dd-yyyy"),
      },
      {
        item: "Pick up stuff",
        deadlineDay: format(new Date(), "MM-dd-yyyy"),
      },
    ],
  },
  {
    title: "Today",
    fontAwesomeClass: [, "fa-solid", "fa-sun"],
    listItems: [
      {
        item: "christmas",
        deadlineDay: format(new Date(2014, 1, 11), "MM-dd-yyyy"),
      },
    ],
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

export default apiData;
