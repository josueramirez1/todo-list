import createLocalStorage from "./helpers/createLocalStorage.js";
import createSectionItems from "./helpers/createSectionItems.js";
import createSectionTitle from "./helpers/createSectionTitle.js";

export default function openListItems(dataListArray, clickedItem = "Inbox") {
  let item;
  let itemsInLocalStorage = [];

  //loop to find any values already in local storage
  for (let i = 0; i < dataListArray.length; i++) {
    let title = localStorage.getItem(dataListArray[i].title);
    if (!title) {
      continue;
    } else {
      itemsInLocalStorage.push(JSON.parse(title));
    }
  }

  //conditional statement
  //if no local storage, create it (adding empty string to represent extra div) and load the default ui
  if (itemsInLocalStorage.length <= 0) {
    //this function will change the datalistarray from there, adding
    dataListArray = createLocalStorage(dataListArray);
    itemsInLocalStorage = dataListArray.map((item) => item.listItems);
    item = dataListArray.find((item) => item.title === clickedItem);
  }

  //if there is data in the itemInLocalStorage variable then update them in the dataListArray
  //also make the default ui appear for now
  if (itemsInLocalStorage.length > 0) {
    itemsInLocalStorage.forEach((arr, index) => {
      //if arr is filled, add an empty div to fill in later
      if (arr.every((value) => value)) {
        const addIn = [""];
        arr = [...arr, ...addIn];
      }
      dataListArray[index].listItems = arr;
    });
    itemsInLocalStorage = dataListArray.map((item) => item.listItems);
    item = dataListArray.find((item) => item.title === clickedItem);
  }

  const sectionTitle = createSectionTitle(item);
  const sectionItems = createSectionItems(item);

  return { sectionTitle, sectionItems };
}
