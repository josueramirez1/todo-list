import handleSectionItemEvent from "./helpers/handleSectionItemEvent.js";
import handleAsideListItems from "./helpers/handleAsideListItems.js";
import handleNewListItem from "./helpers/handleNewListItem.js";

export default function click(data, lists) {
  document.addEventListener("click", (e) => {
    //when user clicks on one of aside list items
    if (e.target.closest(".aside-list-item")) handleAsideListItems(e, data);

    //when user clicks on New List...
    if (e.target.closest("#aside-new-list")) {
      handleNewListItem(data, lists);
    }

    //when user clicks on section item
    if (e.target.closest(".section-list-item")) {
      handleSectionItemEvent(e, data);
    }
  });
}
