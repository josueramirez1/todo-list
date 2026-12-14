import NewList from "../dataLists/NewList.js";

export default function handleNewListItem(data, lists) {
  const test = NewList();
  console.log(lists);
  console.log(data);

  //replace aside list with updated data list
  data?.push(test);
  console.log(data);
  lists.replaceChildren();
  data?.forEach((obj) => {
    //create element

    let asideListName;

    if (data[data.length - 1] === obj) {
      asideListName = document.createElement("input");
      asideListName.type = "text";
      asideListName.classList.add("aside-list-input");
    } else {
      asideListName = document.createElement("span");
      asideListName.classList.add("aside-list-span");
    }

    const asideListNameDiv = document.createElement("div");
    const asideListNameIcon = document.createElement("i");

    //text
    asideListName.textContent = obj.header;
    ///

    //add classnames and data attribute
    asideListNameDiv.classList.add("aside-list-item");
    asideListNameDiv.dataset.header = `${obj.header}`;
    obj.fontAwesomeClass.forEach((icon) =>
      asideListNameIcon.classList.add(icon),
    );

    //append
    asideListNameDiv.append(asideListNameIcon, asideListName);
    lists.append(asideListNameDiv);
  });
}
