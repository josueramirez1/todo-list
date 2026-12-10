import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleSectionItemChanges(
  item,
  section,
  parent,
  data,
  e,
) {
  let initialContent = "";
  let child = null;
  const date = [...parent.children].find((s) => s.closest(".due-date"));
  const label = [...parent.children].map((el) => {
    return [...el.children].find((l) => l.closest(".content"));
  });

  if (e.target.closest(".content")) child = label[0];

  if (e.target.closest(".due-date")) child = date;

  console.log(child);

  //eventlisteners to show update in both ui and local storage
  child.addEventListener("focus", () => (initialContent = child.textContent));
  child.addEventListener("blur", () => {
    if (child.textContent !== initialContent) {
      let element;
      let elementUpdated;

      //use activename to find object in data
      const activeItemElement = [...section.children].find(
        (item) => item.dataset.header,
      );
      const activeName = activeItemElement.dataset.header;
      item = data?.find((obj) => obj.header === activeName);

      //select updated labels or span depending on child
      if (child.closest("label")) {
        element = [...document.querySelectorAll("label")];
      }

      if (child.closest(".due-date")) {
        element = [...document.querySelectorAll(".due-date")];
      }

      elementUpdated = element.map((element) => element.textContent);

      //update data with new array
      item.listItems.forEach((obj, index) => {
        if (child.closest("label")) obj.header = elementUpdated[index];
        if (child.closest(".due-date")) obj.dueDate = elementUpdated[index];
      });

      //fire functions to create new sections
      const sectionTitle = createSectionTitle(item);
      const sectionItems = createSectionItems(item);
      section.replaceChildren(sectionTitle, sectionItems);
    }
  });
  child.focus();
}
