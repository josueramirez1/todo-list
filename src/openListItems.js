import createLocalStorage from "./helpers/createLocalStorage.js";
import createSectionItems from "./helpers/createSectionItems.js";
import createSectionTitle from "./helpers/createSectionTitle.js";

export default function openListItems(dataListObj, clickedItem = "Inbox") {
  let item;
  let sectionTitle;
  let sectionItems;

  //if no local storage create it
  if (
    !dataListObj.find((item) => JSON.parse(localStorage.getItem(item.title)))
  ) {
    dataListObj = createLocalStorage(dataListObj);
    //load default ui
    item = dataListObj.find((item) => item.title === clickedItem);
  }

  if (!dataListObj) {
    item = dataListObj.find((item) => item.title === clickedItem);
  } else if (dataListObj) {
    //select name obj
    item = dataListObj.find((item) => item.title === clickedItem);
    //lets check to see if all spots in array are filled...
    console.log(item.listItems);
    console.log(item.listItems[item.listItems.length - 1] !== "" || []);
    if (item.listItems[item.listItems.length - 1] !== "" || []) {
      const addIn = [""];
      let updatedArr = [...item.listItems, ...addIn];
      localStorage.setItem(item.title, JSON.stringify(updatedArr));
      item.listItems = updatedArr;
    }
  }

  sectionTitle = createSectionTitle(item);
  sectionItems = createSectionItems(item);
  let data = [...dataListObj];
  return { sectionTitle, sectionItems, data };
}
