export default function createAsideNewListItem() {
  const listNameDiv = document.createElement("div");
  const listNameSpan = document.createElement("span");
  const listNameIcon = document.createElement("i");
  listNameSpan.textContent = "New Item";
  listNameSpan.classList.add("aside-list-span");
  listNameDiv.classList.add("aside-list-item");
  listNameDiv.dataset.itemName = `New Item`;
  listNameDiv.append(listNameIcon, listNameSpan);
  lists.append(listNameDiv);
}
