import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleAsideListItems(e, data) {
  console.log("through here");
  let item;
  const section = document.querySelector("#section");
  const activeItem = e.target.closest(".aside-list-item").dataset.header;
  item = data.find((obj) => obj.header === activeItem);
  console.log(item);
  const sectionTitle = createSectionTitle(item);
  const sectionItems = createSectionItems(item);
  section.replaceChildren(sectionTitle, sectionItems);
}
