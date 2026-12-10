import { format } from "date-fns";

export default function createSectionItems(item) {
  let listDiv = document.createElement("div");
  listDiv.classList.add("section-list-items");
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
    const listItem = document.createElement("div");
    listItem.classList.add("section-list-item");
    const divInputLabel = document.createElement("div");
    const input = document.createElement("input");
    const label = document.createElement("label");
    const span = document.createElement("span");

    input.type = "checkbox";
    input.name = "title";
    input.value = "title";

    label.contentEditable = "false";
    label.classList.add("content");
    label.textContent = item.listItems[i].title;

    divInputLabel.classList.add("section-div-input-label");

    span.classList.add("due-date");
    span.contentEditable = "false";
    span.textContent = item.listItems[i].dueDate;

    divInputLabel.append(input, label);
    listItem.append(divInputLabel, span);
    listDiv.appendChild(listItem);
  }

  //update local storage
  localStorage.setItem(item.header, JSON.stringify(item));

  return listDiv;
}
