import todoItem from "./todoItem.js";

export default function newList(name = "") {
  const obj = {
    projectName: name,
    fontAwesomeClass: ["fa-solid", "fa-list"],
    todoItem: todoItem(),
  };

  const getObj = () => obj;

  return getObj;
}
