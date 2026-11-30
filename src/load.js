import dataListArray from "./dataLists/dataListArray.js";
import openListItems from "./openListItems.js";

export default function load(section, lists) {
  //this load the aside section
  dataListArray.forEach((name) => {
    const asideListNameDiv = document.createElement("div");
    const asideListNameSpan = document.createElement("span");
    const asideListNameIcon = document.createElement("i");
    asideListNameSpan.textContent = name.title;
    asideListNameSpan.classList.add("aside-list-span");
    asideListNameDiv.classList.add("aside-list-item");
    asideListNameDiv.dataset.itemName = `${name.title}`;
    name.fontAwesomeClass.forEach((icon) =>
      asideListNameIcon.classList.add(icon),
    );
    asideListNameDiv.append(asideListNameIcon, asideListNameSpan);
    lists.append(asideListNameDiv);
  });
  //this loads the section depending on what is passed or what is the default
  const { sectionTitle, sectionItems } = openListItems();
  section.append(sectionTitle, sectionItems);
}
