import todoItem from "./todoItem.js";

const projects = [
  {
    projectName: "Inbox",
    fontAwesomeClass: ["fa-solid", "fa-inbox"],
    todoItem: todoItem(),
  },
  {
    projectName: "Today",
    fontAwesomeClass: ["fa-solid", "fa-sun"],
    todoItem: todoItem(),
  },
  {
    projectName: "Upcoming",
    fontAwesomeClass: ["fa-solid", "fa-calendar"],
    todoItem: todoItem(),
  },
  {
    projectName: "Anytime",
    fontAwesomeClass: ["fa-solid", "fa-house"],
    todoItem: todoItem(),
  },
  {
    projectName: "Someday",
    fontAwesomeClass: ["fa-solid", "fa-dog"],
    todoItem: todoItem(),
  },
];

export { projects };
