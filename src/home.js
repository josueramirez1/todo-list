import createMain from "./helpers/createMain.js";
import createAside from "./helpers/createAside.js";
import createSection from "./helpers/createSection.js";
import createAsideNewList from "./helpers/createAsideNewList.js";
import createAsideList from "./helpers/createAsideList.js";
import load from "./load.js";

export default function home(dataListObj) {
  //call helper functions
  const body = document.querySelector("body");
  const main = createMain();
  const aside = createAside();
  const section = createSection();
  const lists = createAsideList();
  const newList = createAsideNewList();

  //append
  body.appendChild(main);
  main.append(aside, section);
  aside.append(lists, newList);

  const data = load(section, lists, dataListObj);
  return data;
}
