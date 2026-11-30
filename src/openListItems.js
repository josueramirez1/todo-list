import createLocalStorage from "./helpers/createLocalStorage.js";
import createSectionItems from "./helpers/createSectionItems.js";
import createSectionTitle from "./helpers/createSectionTitle.js";

export default function openListItems(dataListObj, clickedItem = "Inbox") {
  let item;
  let sectionTitle;
  let sectionItems;
  let dataObj = [...dataListObj];

  if (!dataObj) {
    item = dataListObj.find((item) => item.title === clickedItem);
  }

  //if no local storage create it
  if (!dataObj.find((item) => localStorage.getItem(item.title))) {
    dataObj = createLocalStorage(dataObj);
    //load default ui
    item = dataObj.find((item) => item.title === clickedItem);
  }

  //
  if (dataObj) {
    item = dataListObj.find((item) => item.title === clickedItem);
    if (dataObj.find((item) => localStorage.getItem(item.title).length <= 0)) {
      const addIn = [""];
      let updatedArr = [...item.listItems, ...addIn];
      localStorage.setItem(item.title, JSON.stringify(updatedArr));
      item.listItems = updatedArr;
    }
  }

  sectionTitle = createSectionTitle(item);
  sectionItems = createSectionItems(item);
  return { sectionTitle, sectionItems };
}
