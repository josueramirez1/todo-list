import createLocalStorage from "./helpers/createLocalStorage.js";
import createSectionItems from "./helpers/createSectionItems.js";
import createSectionTitle from "./helpers/createSectionTitle.js";

export default function openListItems(dataListObj, clickedItem = "Inbox") {
  let item;
  let sectionTitle;
  let sectionItems;
  let dataObj = [...dataListObj];

  //if no local storage create it
  if (!dataObj.find((item) => JSON.parse(localStorage.getItem(item.title)))) {
    dataObj = createLocalStorage(dataObj);
    //load default ui
    item = dataObj.find((item) => item.title === clickedItem);
  }

  if (!dataObj) {
    item = dataListObj.find((item) => item.title === clickedItem);
  } else if (dataObj) {
    //select default name
    item = dataObj.find((item) => item.title === clickedItem);
    //assuming local storage
    //lets check to see if all spots in array are filled...
    if (
      dataObj.find((item) => {
        //this is an array from local storage
        return JSON.parse(localStorage.getItem(item.title)).at(-1) !== "";
      })
    ) {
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
