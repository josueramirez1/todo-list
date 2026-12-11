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
    const sectionDivInputLabel = document.createElement("div");
    const sectionDivInputLabelDate = document.createElement("div");
    const input = document.createElement("input");
    const label = document.createElement("label");
    const span = document.createElement("span");
    const p = document.createElement("p");

    input.type = "checkbox";
    input.name = "title";
    input.value = "title";

    label.contentEditable = "false";
    label.classList.add("content");
    label.textContent = item.listItems[i].title;

    sectionDivInputLabel.classList.add("section-div-input-label");
    sectionDivInputLabelDate.classList.add("section-div-input-label-date");

    span.classList.add("due-date");
    span.contentEditable = "false";
    span.textContent = item.listItems[i].dueDate;

    p.classList.add("description");
    p.contentEditable = "false";
    p.textContent = item.listItems[i].description;

    sectionDivInputLabel.append(input, label);
    sectionDivInputLabelDate.append(sectionDivInputLabel, span);
    sectionListItem.append(sectionDivInputLabelDate, p);
    sectionListDiv.appendChild(sectionListItem);
  }

  //update local storage
  localStorage.setItem(item.header, JSON.stringify(item));

  return sectionListDiv;
}
