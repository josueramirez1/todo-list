export default function createModal(data) {
  //select main
  const body = document.querySelector("body");
  const modal = document.createElement("dialog");
  modal.classList.add("modal");

  //input labels
  const titleInput = document.createElement("input");
  const modalTitle = document.createElement("h1");

  modalTitle.textContent = "New List Name?";
  modal.append(modalTitle, titleInput);
  console.log(data);
  body.appendChild(modal);

  //create list with items needed
}
