import openListItems from "../openListItems.js";

export default function handleAsideListItems(e, dataListObj) {
  debugger;
  const section = document.querySelector("#section");
  const activeItem = e.target.closest(".aside-list-item").dataset.itemName;
  let { sectionTitle, sectionItems } = openListItems(dataListObj, activeItem);
  section.replaceChildren(sectionTitle, sectionItems);
}
