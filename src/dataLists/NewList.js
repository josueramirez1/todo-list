import { format } from "date-fns";

export default function NewList(header = "New-List") {
  const fontAwesomeIcon = ["fa-solid", "fa-list"];
  const dueDate = format(new Date(), "yyyy-MM-dd");
  const title = "Add Title...";
  const description = "Add Description...";
  const priority = "low";

  const getHeader = () => header;
  const getTitle = () => title;
  const getDescription = () => description;
  const getFontAwesomeIcon = () => fontAwesomeIcon;
  const getDueDate = () => dueDate;
  const getPriority = () => priority;
  const getListItems = () => {
    return [
      {
        title: getTitle(),
        description: getDescription(),
        dueDate: getDueDate(),
        priority: getPriority(),
      },
    ];
  };

  return {
    header: getHeader(),
    fontAwesomeClass: getFontAwesomeIcon(),
    listItems: getListItems(),
  };
}
