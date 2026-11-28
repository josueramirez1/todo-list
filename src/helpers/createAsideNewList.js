export default function createAsideNewList() {
  const newListDiv = document.createElement("div");
  const newListBtnS = document.createElement("span");
  const newListBtnI = document.createElement("i");
  newListBtnS.textContent = "New List";
  newListBtnS.classList.add("aside-list-span");
  newListBtnI.classList.add("fa-solid", "fa-plus");
  newListDiv.id = "aside-new-list";
  newListDiv.append(newListBtnI, newListBtnS);
  return newListDiv;
}
