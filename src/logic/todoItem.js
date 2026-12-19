import { format } from "date-fns";

export default function todoItem() {
  const title = "Add title...";
  const description = "Add description...";
  const checklist = false;
  const dueDate = format(new Date(), "yyyy-MM-dd");
  const priority = "low";

  const getTitle = () => title;
  const getDescription = () => description;
  const getChecklist = () => checklist;
  const getDueDate = () => dueDate;
  const getPriority = () => priority;

  return {
    title: getTitle(),
    description: getDescription(),
    checklist: getChecklist(),
    dueDate: getDueDate(),
    priority: getPriority(),
  };
}
