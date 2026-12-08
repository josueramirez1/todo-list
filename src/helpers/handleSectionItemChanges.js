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
  let child = "";
  const date = [...parent.children].find((s) => s.closest(".deadline-day"));
  const text = [...parent.children[0].children].find((t) => t.closest("label"));

  if (e.target.closest("label")) child = text;
  if (e.target.closest(".deadline-day")) child = date;

  child.contentEditable = "true";

  console.log(child);

  //eventlisteners to show update in both ui and local storage
  child.addEventListener("focus", () => (initialContent = child.textContent));
  child.addEventListener("blur", () => {
    if (child.textContent !== initialContent) {
      let element;
      let elementUpdated;

      //use activename to find object in data
      const activeItemElement = [...section.children].find(
        (item) => item.dataset.itemName,
      );
      const activeName = activeItemElement.dataset.itemName;
      item = data?.find((name) => name.title === activeName);

      //select updated labels or span depending on child
      if (child.closest("label")) {
        element = [...document.querySelectorAll("label")];
      }

      if (child.closest(".deadline-day")) {
        element = [...document.querySelectorAll(".deadline-day")];
      }

      elementUpdated = element.map((element) => element.textContent);

      //update data with new array
      item.listItems.forEach((obj, index) => {
        if (child.closest("label")) obj.item = elementUpdated[index];
        if (child.closest(".deadline-day"))
          obj.deadlineDay = elementUpdated[index];
      });

      //fire functions to create new sections
      const sectionTitle = createSectionTitle(item);
      const sectionItems = createSectionItems(item);
      section.replaceChildren(sectionTitle, sectionItems);
    }
  });
  child.focus();
}
