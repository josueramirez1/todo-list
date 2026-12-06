export default function NewList(title) {
  const fontAwesomeIcon = ["fa-solid", "fa-star"];
  const listItems = [];
  const deadlineDay = 32;

  const getTitle = () => title;
  const getFontAwesomeIcon = () => fontAwesomeIcon;
  const getListItems = () => listItems;
  const getDeadlineDay = () => deadlineDay;

  return { getTitle, getFontAwesomeIcon, getListItems, getDeadlineDay };
}
