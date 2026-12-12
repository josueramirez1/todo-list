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
      dueDate: format(new Date(), "MM-dd-yyyy"),
      priority: "",
    });
  }

  //if array has all items filled in add another object to array
  if (item.listItems[item.listItems.length - 1].title !== "") {
    item.listItems.push({
      title: "",
      description: "",
      dueDate: format(new Date(), "MM-dd-yyyy"),
      priority: "",
    });
  }

  for (let i = 0; i < item.listItems.length; i++) {
    const sectionListItem = document.createElement("div");
    sectionListItem.classList.add("section-list-item");
    const sectionInputLabel = document.createElement("div");
    const sectionInputLabelDate = document.createElement("div");
    const sectionDescriptionPriority = document.createElement("div");
    const input = document.createElement("input");
    const label = document.createElement("label");
    const span = document.createElement("span");
    const pri = document.createElement("span");
    const desc = document.createElement("span");

    input.type = "checkbox";
    input.name = "title";
    input.value = "title";

    label.contentEditable = "false";
    label.classList.add("content");
    label.textContent = item.listItems[i].title;

    sectionInputLabel.classList.add("section-input-label");
    sectionInputLabelDate.classList.add("section-input-label-date");
    sectionDescriptionPriority.classList.add("section-description-priority");

    span.classList.add("due-date");
    span.contentEditable = "false";
    span.textContent = item.listItems[i].dueDate;

    desc.classList.add("description");
    desc.contentEditable = "false";
    desc.textContent = item.listItems[i].description;

    pri.classList.add("priority");
    pri.contentEditable = "false";
    pri.textContent = item.listItems[i].priority;

    if (pri.textContent === "high") pri.style.color = "red";
    if (pri.textContent === "medium") pri.style.color = "yellow";
    if (pri.textContent === "low") pri.style.color = "green";

    sectionInputLabel.append(input, label);
    sectionInputLabelDate.append(sectionInputLabel, span);
    sectionDescriptionPriority.append(desc, pri);
    sectionListItem.append(sectionInputLabelDate, sectionDescriptionPriority);
    sectionListDiv.appendChild(sectionListItem);
  }

  //update local storage
  localStorage.setItem(item.header, JSON.stringify(item));

  return sectionListDiv;
}
