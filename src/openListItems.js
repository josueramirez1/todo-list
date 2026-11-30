import createLocalStorage from "./helpers/createLocalStorage.js";
import createSectionItems from "./helpers/createSectionItems.js";
import createSectionTitle from "./helpers/createSectionTitle.js";

export default function openListItems(dataListObj, clickedItem = "Inbox") {
  let item;
  let sectionTitle;
  let sectionItems;
  let dataObj = { ...dataListObj };
  console.log(dataObj);

  if (!dataListObj) {
    item = dataListObj.find((item) => item.title === clickedItem);
  }

  //if no local storage create it
  const isInLocalStorage = dataListObj.find((item) => {
    return localStorage.getItem(item.title);
  });
  if (!isInLocalStorage) {
    dataObj = createLocalStorage(dataListObj);
    //load default ui
    item = dataObj.find((item) => item.title === clickedItem);
  }

  console.log(dataObj);

  if (dataListObj) {
    // const section = document.querySelector("#section").replaceChildren();
    // console.log(section);
    const addIn = [""];
    item = dataListObj.find((item) => item.title === clickedItem);
    let updatedArr = [...item.listItems, ...addIn];
    localStorage.setItem(item.title, JSON.stringify(updatedArr));
    item.listItems = updatedArr;
  }

  sectionTitle = createSectionTitle(item);
  sectionItems = createSectionItems(item);
  return { sectionTitle, sectionItems };
}
