import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleAsideListItems(e, data) {
  let item;
  const section = document.querySelector("#section");
  const activeItem = e.target.closest(".aside-list-item").dataset.itemName;
  item = data.find((item) => item.title === activeItem);
  console.log(item);
  const sectionTitle = createSectionTitle(item);
  const sectionItems = createSectionItems(item);
  section.replaceChildren(sectionTitle, sectionItems);
}
