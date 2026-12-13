import { format } from "date-fns";

export default function createSectionItems(item) {
  let sectionListDiv = document.createElement("div");
  sectionListDiv.classList.add("section-list-items");
  //create section items
  //if array has nothing, push an object which will update the data and create a label
  if (item.listItems.length <= 0) {
    item.listItems.push({
      title: "",
      description: "",
      dueDate: format(new Date(), "yyyy-MM-dd"),
      priority: "",
    });
  }

  //if array has all items filled in add another object to array
  if (item.listItems[item.listItems.length - 1].title !== "") {
    item.listItems.push({
      title: "",
      description: "",
      dueDate: format(new Date(), "yyyy-MM-dd"),
      priority: "",
    });
  }

  for (let i = 0; i < item.listItems.length; i++) {
    const sectionListItem = document.createElement("div");
    sectionListItem.classList.add("section-list-item");
    const sectionCheckboxTitle = document.createElement("div");
    const sectionCheckboxTitleDate = document.createElement("div");
    const sectionDescriptionPriority = document.createElement("div");
    const checkbox = document.createElement("input");
    const title = document.createElement("label");
    const dueDate = document.createElement("input");
    const pri = document.createElement("span");
    const desc = document.createElement("span");

    checkbox.type = "checkbox";
    checkbox.name = "title";
    checkbox.value = "title";

    title.type = "text";
    title.contentEditable = "false";
    title.classList.add("content");
    title.textContent = item.listItems[i].title;

    sectionCheckboxTitle.classList.add("section-checkbox-title");
    sectionCheckboxTitleDate.classList.add("section-checkbox-title-date");
    sectionDescriptionPriority.classList.add("section-description-priority");

    dueDate.classList.add("date-due");
    dueDate.contentEditable = "false";
    dueDate.type = "date";
    dueDate.name = "due-date";
    dueDate.value = item.listItems[i].dueDate.toUpperCase();

    desc.classList.add("description");
    desc.contentEditable = "false";
    desc.textContent = item.listItems[i].description;

    pri.classList.add("priority");
    pri.contentEditable = "false";
    pri.textContent = item.listItems[i].priority;

    if (pri.textContent === "high") pri.style.color = "red";
    if (pri.textContent === "medium") pri.style.color = "yellow";
    if (pri.textContent === "low") pri.style.color = "green";

    sectionCheckboxTitle.append(checkbox, title);
    sectionCheckboxTitleDate.append(sectionCheckboxTitle, dueDate);
    sectionDescriptionPriority.append(desc, pri);
    sectionListItem.append(
      sectionCheckboxTitleDate,
      sectionDescriptionPriority,
    );
    sectionListDiv.appendChild(sectionListItem);
  }

  //update local storage
  localStorage.setItem(item.header, JSON.stringify(item));

  return sectionListDiv;
}
