import "./styles.css";
import home from "./home.js";
import apiData from "./dataLists/apiData.js";

function init() {
  let data = [];

  if (localStorage.length <= 0) {
    data = [...apiData];
  } else {
    //compare any changes; if changes look different than what was last saved, update it
    for (let i = 0; i < apiData.length; i++) {
      const key = localStorage.key(i);
      const value = JSON.parse(localStorage.getItem(key));
      if (value !== apiData[i]) {
        data.push(value);
      } else {
        data.push(apiData[i]);
      }
    }
  }
  console.log(data);
  home(data);
}

init();
