import handleSectionItemEvent from "./helpers/handleSectionItemEvent.js";
import handleAsideListItems from "./helpers/handleAsideListItems.js";

export default function click(dataListObj) {
  document.addEventListener("click", (e) => {
    const asideNewList = document.querySelector("#aside-new-list");

    //when user clicks on one of aside list items
    if (e.target.closest(".aside-list-item"))
      handleAsideListItems(e, dataListObj, section);

    //when user clicks on section item
    if (e.target.closest(".section-list-item")) {
      handleSectionItemEvent(e, dataListObj);
    }
  });

  //if user clicks on aside list items...
  // asideDefaultList.forEach((asideDefaultItem) => {
  //   asideDefaultItem.addEventListener("click", (e) => {
  //     const section = document.querySelector("#section");
  //     const activeItem = asideDefaultItem.dataset.itemName;
  //     let { sectionTitle, sectionItems } = openListItems(activeItem);
  //     section.replaceChildren(sectionTitle, sectionItems);
  //     //collect section items
  //     let sectionListItems = [...sectionItems.children];
  //     handleSectionItemEvent(sectionListItems);
  //   });
  // });

  //if user clicks on aside new list

  //   //if all items have something written create a blank section item
  // });
}
