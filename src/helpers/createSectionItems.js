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
    const input = document.createElement("input");
    const label = document.createElement("label");

    input.type = "checkbox";
    input.name = "item";
    input.value = "item";

    label.contentEditable = "false";
    label.textContent = item.listItems[i].item;
    listItem.append(input, label);
    listDiv.appendChild(listItem);
  }

  //update local storage
  localStorage.setItem(item.title, JSON.stringify(item));

  return listDiv;
}
