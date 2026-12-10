import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleSectionItemEvent(e, data) {
  let item;
  let dateInitialContent = "";
  let labelInitalContent = "";
  let section = document.querySelector("#section");
  const parent = e.target.closest(".section-list-item");
  const date = [...parent.children].find((s) => s.closest(".due-date"));
  const label = [...parent.children].map((el) => {
    return [...el.children].find((l) => l.closest(".content"));
  });
  console.log(label);

  label[0].contentEditable = "true";
  date.contentEditable = "true";

  // handleSectionItemChanges(item, section, parent, data, e);

  label[0].addEventListener(
    "focus",
    () => (labelInitalContent = label[0].textContent),
  );
  label[0].addEventListener("blur", () => {
    if (label[0].textContent !== labelInitalContent) {
      let element;
      let elementUpdated;

      //use activename to find object in data
      const activeItemElement = [...section.children].find(
        (item) => item.dataset.header,
      );
      const activeName = activeItemElement.dataset.header;
      item = data?.find((obj) => obj.header === activeName);

      //select updated labels or span depending on child

      element = [...document.querySelectorAll(".content")];
      console.log(element);

      elementUpdated = element.map((element) => element.textContent);
      console.log(elementUpdated);
      //update data with new array
      item.listItems.forEach(
        (obj, index) => (obj.header = elementUpdated[index]),
      );

      //fire functions to create new sections
      const sectionTitle = createSectionTitle(item);
      const sectionItems = createSectionItems(item);
      section.replaceChildren(sectionTitle, sectionItems);
    }
  });

  date.addEventListener("focus", () => {
    dateInitialContent = date.textContent;
  });
  date.addEventListener("blur", () => {
    if (date.textContent !== dateInitialContent) {
      let element;
      let elementUpdated;

      //use activename to find object in data
      const activeItemElement = [...section.children].find(
        (item) => item.dataset.header,
      );
      const activeName = activeItemElement.dataset.header;
      item = data?.find((obj) => obj.header === activeName);

      //select updated labels or span depending on child

      element = [...document.querySelectorAll(".due-date")];

      elementUpdated = element.map((element) => element.textContent);

      //update data with new array
      item.listItems.forEach(
        (obj, index) => (obj.dueDate = elementUpdated[index]),
      );

      //fire functions to create new sections
      const sectionTitle = createSectionTitle(item);
      const sectionItems = createSectionItems(item);
      section.replaceChildren(sectionTitle, sectionItems);
    }
  });
}
