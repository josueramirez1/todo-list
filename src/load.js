import dataListArray from "./dataLists/dataListArray.js";
import openListItems from "./openListItems.js";

export default function load(section, lists) {
  dataListArray.forEach((name) => {
    const listNameDiv = document.createElement("div");
    const listNameSpan = document.createElement("span");
    const listNameIcon = document.createElement("i");
    listNameSpan.textContent = name.title;
    listNameSpan.classList.add("aside-list-span");
    listNameDiv.classList.add("aside-list-item");
    listNameDiv.dataset.itemName = `${name.title}`;
    name.fontAwesomeClass.forEach((icon) => listNameIcon.classList.add(icon));
    listNameDiv.append(listNameIcon, listNameSpan);
    lists.append(listNameDiv);
  });
  const { sectionTitle, sectionItems } = openListItems();
  section.append(sectionTitle, sectionItems);
}
