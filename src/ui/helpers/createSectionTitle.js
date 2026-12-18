export default function createSectionTitle(item) {
  const listTitle = document.createElement("h1");
  const listTitleS = document.createElement("span");
  const listTitleI = document.createElement("i");

  //title
  //   if (item.header) {
  //     listTitle.classList.add(item.header.toLowerCase());
  //   }

  listTitle.dataset.projectName = item.projectName;
  listTitleS.textContent = item.projectName;
  listTitleS.classList.add("section-list-span");
  item.fontAwesomeClass.forEach((element) => {
    listTitleI.classList.add(element);
  });
  listTitle.append(listTitleI, listTitleS);
  return listTitle;
}
