export default function handleNewListItem(e, data, lists) {
  //replace aside list with updated data list
  data?.push({
    header: "",
    fontAwesomeClass: ["fa-solid", "fa-list"],
    listItems: [],
  });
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
