import openListItems from "../openListItems.js";

export default function handleAsideListItems(e) {
  const section = document.querySelector("#section");
  const activeItem = e.target.closest(".aside-list-item").dataset.itemName;
  let { sectionTitle, sectionItems } = openListItems(activeItem);
  section.replaceChildren(sectionTitle, sectionItems);
}
