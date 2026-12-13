export default function NewList(title) {
  const fontAwesomeIcon = ["fa-solid", "fa-star"];
  const listItems = [];
  const dueDate = 32;

  const getTitle = () => title;
  const getFontAwesomeIcon = () => fontAwesomeIcon;
  const getListItems = () => listItems;
  const getDueDate = () => dueDate;

  return { getTitle, getFontAwesomeIcon, getListItems, getDueDate };
}
