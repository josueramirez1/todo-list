import openListItems from "../openListItems.js";

export default function handleAsideListItems(e, data) {
  const section = document.querySelector("#section");
  const activeItem = e.target.closest(".aside-list-item").dataset.itemName;
  console.log(data);
  let { sectionTitle, sectionItems } = openListItems(data, activeItem);
  section.replaceChildren(sectionTitle, sectionItems);
}
