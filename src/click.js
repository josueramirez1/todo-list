import handleSectionItemEvent from "./helpers/handleSectionItemEvent.js";
import handleAsideListItems from "./helpers/handleAsideListItems.js";

export default function click(data) {
  document.addEventListener("click", (e) => {
    const asideNewList = document.querySelector("#aside-new-list");

    //when user clicks on one of aside list items
    if (e.target.closest(".aside-list-item")) handleAsideListItems(e, data);

    //when user clicks on section item
    if (e.target.closest(".section-list-item")) {
      handleSectionItemEvent(e, data);
    }
  });
}
