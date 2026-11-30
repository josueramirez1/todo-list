import openListItems from "../openListItems.js";

export default function handleAsideListItems(e, dataListArray) {
  const section = document.querySelector("#section");
  const activeItem = e.target.closest(".aside-list-item").dataset.itemName;
  let { sectionTitle, sectionItems } = openListItems(dataListArray, activeItem);
  section.replaceChildren(sectionTitle, sectionItems);
}
