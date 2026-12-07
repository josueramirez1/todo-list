import "./styles.css";
import home from "./home.js";
import apiData from "./dataLists/apiData.js";

function init() {
  let data = [];

  if (localStorage.length <= 0) {
    data = [...apiData];
  } else {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      console.log(key);
      if (!key) {
        data.push(apiData[i]);
      } else {
        const value = JSON.parse(localStorage.getItem(key));
        data.push(value);
      }
    }
  }

  console.log(data);

  home(data);
}

init();
