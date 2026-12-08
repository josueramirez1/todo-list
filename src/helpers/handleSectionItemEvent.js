import handleSectionItemChanges from "./handleSectionItemChanges.js";

export default function handleSectionItemEvent(e, data) {
  let item;
  // let dateInitialContent = "";
  // let itemInitalContent = ""
  let section = document.querySelector("#section");
  const parent = e.target.closest(".section-list-item");

  handleSectionItemChanges(item, section, parent, data, e);
}
