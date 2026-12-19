import todoItem from "./todoItem.js";

const projects = [
  {
    projectName: "Inbox",
    fontAwesomeClass: ["fa-solid", "fa-inbox"],
    todoItems: [todoItem()],
  },
  {
    projectName: "Today",
    fontAwesomeClass: ["fa-solid", "fa-sun"],
    todoItems: [todoItem()],
  },
  {
    projectName: "Upcoming",
    fontAwesomeClass: ["fa-solid", "fa-calendar"],
    todoItems: [todoItem()],
  },
  {
    projectName: "Anytime",
    fontAwesomeClass: ["fa-solid", "fa-house"],
    todoItems: [todoItem()],
  },
  {
    projectName: "Someday",
    fontAwesomeClass: ["fa-solid", "fa-dog"],
    todoItems: [todoItem()],
  },
];

export { projects };
