import createSectionTitle from "./helpers/createSectionTitle.js";
import createSectionItems from "./helpers/createSectionItems.js";
import click from "./click.js";

export default function load(section, lists, data) {
  let item;

  //this loads the aside section
  data?.forEach((name) => {
    //create element
    const asideListNameDiv = document.createElement("div");
    const asideListNameSpan = document.createElement("span");
    const asideListNameIcon = document.createElement("i");

    //text
    asideListNameSpan.textContent = name.title;

    //add classnames and data attribute
    asideListNameSpan.classList.add("aside-list-span");
    asideListNameDiv.classList.add("aside-list-item");
    asideListNameDiv.dataset.itemName = `${name.title}`;
    name.fontAwesomeClass.forEach((icon) =>
      asideListNameIcon.classList.add(icon),
    );

    //append
    asideListNameDiv.append(asideListNameIcon, asideListNameSpan);
    lists.append(asideListNameDiv);
  });

  //this loads the default section
  item = data?.find((item) => item.title === "Inbox");
  const sectionTitle = createSectionTitle(item);
  const sectionItems = createSectionItems(item);
  //create section items is where the blank item is created AND local storage is updated

  section.append(sectionTitle, sectionItems);

  //run click function here to provide functionality
  click(data);
}
