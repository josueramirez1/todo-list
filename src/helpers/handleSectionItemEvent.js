import openListItems from "../openListItems.js";

export default function handleSectionItemEvent(e, dataListArray) {
  let initialContent = "";
  let sectionListItems = document.querySelector(".section-list-items");
  const parent = e.target.closest(".section-list-item");
  const child = [...parent.children].find((c) => c.closest("label"));
  child.contentEditable = "true";
  child.addEventListener("focus", () => (initialContent = child.textContent));
  child.addEventListener("blur", () => {
    if (child.textContent !== initialContent) {
      const title = document.querySelector(".section-list-span").textContent;
      const labels = [...document.querySelectorAll("label")];
      const updatedLabels = labels.map((label) => label.textContent);
      localStorage.setItem(title, JSON.stringify(updatedLabels));
      //if every label is full with text, add a new blank item
      openListItems(dataListArray, title);
    }
  });
  child.focus();
}
