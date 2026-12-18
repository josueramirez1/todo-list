import { format } from "date-fns";

export default function todoItem() {
  const title = "";
  const description = "";
  const subtitle = "Add subtitle...";
  const checklist = false;
  const dueDate = format(new Date(), "yyyy-MM-dd");
  const note = "Add note...";
  const priority = "low";

  const getTitle = () => title;
  const getDescription = () => description;
  const getSubtitle = () => subtitle;
  const getChecklist = () => checklist;
  const getDueDate = () => dueDate;
  const getNote = () => note;
  const getPriority = () => priority;

  return {
    title: getTitle(),
    description: getDescription(),
    subtitle: getSubtitle(),
    checklist: getChecklist(),
    dueDate: getDueDate(),
    note: getNote(),
    priority: getPriority(),
  };
}
