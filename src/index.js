import "./styles.css";
import home from "./home.js";
import apiData from "./dataLists/apiData.js";

function init() {
  let data = [];

  if (localStorage.length <= 0) {
    //if nothing the whole apiData will load and be added but only the Inbox local storage will appear unless others are clicked on
    data = [...apiData];
    data?.forEach((item) => {
      localStorage.setItem(item.header, JSON.stringify(item));
    });
  } else if (localStorage.length > 0) {
    //compare any changes; if changes look different than what was last saved, update it
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const value = JSON.parse(localStorage.getItem(key));
      data.push(value);
    }
  }
  home(data);
}

init();
