import "./styles.css";
import home from "./home.js";
import click from "./click.js";
import apiData from "./dataLists/apiData.js";

function init() {
  const dataListObj = [...apiData];
  const data = home(dataListObj);
  click(data);
}

init();
