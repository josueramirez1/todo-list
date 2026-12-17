import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleAsideListItems(e, data) {
  let item;
  let activeItem;
  const section = document.querySelector("#section");
  const asideListInput = document.querySelector(".aside-list-input");

  //this is when user clicks on new list button
  if (asideListInput) {
    const asideListSpan = document.createElement("span");
    asideListInput.addEventListener("blur", () => {
      const value = asideListInput.value;
      asideListInput.replaceWith(asideListSpan);
      asideListSpan.classList.add("aside-list-span");
      asideListSpan.textContent = value;
    });
  }

  //but if user clicks existing items, items have a header to select and compare it with the object
  activeItem = e.target.closest(".aside-list-item").dataset.header;
  item = data.find((obj) => obj.header === activeItem);
  const sectionTitle = createSectionTitle(item);
  const sectionItems = createSectionItems(item);
  section.replaceChildren(sectionTitle, sectionItems);
}
