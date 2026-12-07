import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleSectionItemEvent(e, data) {
  let item;
  let initialContent = "";
  let listDiv;
  let section = document.querySelector("#section");
  const parent = e.target.closest(".section-list-item");
  const child = [...parent.children].find((c) => c.closest("label"));
  child.contentEditable = "true";

  //eventlisteners to show update in both ui and local storage
  child.addEventListener("focus", () => (initialContent = child.textContent));
  child.addEventListener("blur", () => {
    if (child.textContent !== initialContent) {
      //select updated labels
      const labels = [...document.querySelectorAll("label")];
      const updatedLabels = labels.map((label) => label.textContent);

      //use activename to find object in data
      const activeItemElement = [...section.children].find(
        (item) => item.dataset.itemName,
      );
      const activeName = activeItemElement.dataset.itemName;
      item = data?.find((name) => name.title === activeName);
      //update data with new array
      item.listItems.forEach((obj, index) => {
        obj.item = updatedLabels[index];
      });
      console.log(item);

      //fire functions to create new sections

      const sectionTitle = createSectionTitle(item);
      const sectionItems = createSectionItems(item);
      section.replaceChildren(sectionTitle, sectionItems);

      // section.append(listDiv.sectionTitle, listDiv.sectionItems);
    }
  });
  child.focus();
}
