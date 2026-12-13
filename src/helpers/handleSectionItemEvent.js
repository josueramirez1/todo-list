import createSectionTitle from "./createSectionTitle.js";
import createSectionItems from "./createSectionItems.js";

export default function handleSectionItemEvent(e, data) {
  let item;
  let dateInitialContent = "";
  let labelInitalContent = "";
  let descriptionInitialContent = "";
  let section = document.querySelector("#section");
  const date = e.target.closest(".due-date");
  const description = e.target.closest(".description");
  const label = e.target.closest(".content");
  // const priority

  if (label) {
    label.contentEditable = "true";

    //label
    label.addEventListener("focus", () => {
      labelInitalContent = label.textContent;
    });
    label.addEventListener("blur", () => {
      if (label.textContent !== labelInitalContent) {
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

        elementUpdated = element.map((element) => element.textContent);

        //update data with new array
        item.listItems.forEach(
          (obj, index) => (obj.title = elementUpdated[index]),
        );

        //fire functions to create new sections
        const sectionTitle = createSectionTitle(item);
        const sectionItems = createSectionItems(item);
        section.replaceChildren(sectionTitle, sectionItems);
      }
    });
  }
  if (date) {
    date.contentEditable = "true";
    //date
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
  if (description) {
    description.contentEditable = "true";
    //description
    description.addEventListener("focus", () => {
      descriptionInitialContent = description.textContent;
    });
    description.addEventListener("blur", () => {
      if (description.textContent !== descriptionInitialContent) {
        let element;
        let elementUpdated;

        //use activename to find object in data
        const activeItemElement = [...section.children].find(
          (item) => item.dataset.header,
        );
        const activeName = activeItemElement.dataset.header;
        item = data?.find((obj) => obj.header === activeName);

        //select updated labels or span depending on child

        element = [...document.querySelectorAll(".description")];

        elementUpdated = element.map((element) => element.textContent);

        //update data with new array
        item.listItems.forEach(
          (obj, index) => (obj.description = elementUpdated[index]),
        );

        //fire functions to create new sections
        const sectionTitle = createSectionTitle(item);
        const sectionItems = createSectionItems(item);
        section.replaceChildren(sectionTitle, sectionItems);
      }
    });
  }

  // if (priority) {}
}
