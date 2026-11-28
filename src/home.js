import createMain from "./helpers/createMain.js";
import createAside from "./helpers/createAside.js";
import createSection from "./helpers/createSection.js";
import createNewList from "./helpers/createNewList.js";
import createList from "./helpers/createList.js";
import openListItems from "./defaultLists/openListItems.js";
import dataListArray from "./dataLists/dataListArray.js";

export default function home() {
  //call helper functions
  const body = document.querySelector("body");
  const main = createMain();
  const aside = createAside();
  const section = createSection();
  const lists = createList();
  const newList = createNewList();

  //append
  body.appendChild(main);
  main.append(aside, section);
  aside.append(lists, newList);
  dataListArray.forEach((name) => {
    const listNameDiv = document.createElement("div");
    const listNameSpan = document.createElement("span");
    const listNameIcon = document.createElement("i");
    listNameSpan.textContent = name.title;
    listNameSpan.classList.add("list-span");
    listNameDiv.classList.add(name.title.toLocaleLowerCase());
    name.fontAwesomeClass.forEach((icon) => listNameIcon.classList.add(icon));
    listNameDiv.append(listNameIcon, listNameSpan);
    lists.append(listNameDiv);
  });
  const { sectionTitle, sectionItems } = openListItems();
  section.append(sectionTitle, sectionItems);
}
