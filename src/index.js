import "./styles.css";
import home from "./home.js";
import click from "./click.js";
import apiData from "./dataLists/apiData.js";

function init() {
  const dataListObj = [...apiData];
  home(dataListObj);
  click(dataListObj);
}

init();
