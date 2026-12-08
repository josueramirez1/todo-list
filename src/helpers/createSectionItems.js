import { format } from "date-fns";

export default function createSectionItems(item) {
  let listDiv = document.createElement("div");
  listDiv.classList.add("section-list-items");
  //create section items
  //if array has nothing, push an object which will update the data and create a label
  if (item.listItems.length <= 0) {
    item.listItems.push({
      item: "",
      deadlineDay: format(new Date(), "MM-dd-yyyy"),
    });
  }

  //if array has all items filled in add another object to array
  if (item.listItems[item.listItems.length - 1].item !== "") {
    item.listItems.push({
      item: "",
      deadlineDay: format(new Date(), "MM-dd-yyyy"),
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
    input.name = "item";
    input.value = "item";

    label.contentEditable = "false";
    label.textContent = item.listItems[i].item;

    divInputLabel.classList.add("section-div-input-label");

    span.classList.add("deadline-day");
    span.contentEditable = "false";
    span.textContent = item.listItems[i].deadlineDay;

    divInputLabel.append(input, label);
    listItem.append(divInputLabel, span);
    listDiv.appendChild(listItem);
  }

  //update local storage
  localStorage.setItem(item.title, JSON.stringify(item));

  return listDiv;
}
