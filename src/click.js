import openListItems from "./openListItems.js";

export default function click() {
  const asideDefaultList = [...document.querySelector("#aside-lists").children];
  const asideNewList = document.querySelector("#aside-new-list");

  //if user clicks on aside list items...
  asideDefaultList.forEach((asideDefaultItem) => {
    asideDefaultItem.addEventListener("click", (e) => {
      const section = document.querySelector("#section");
      const activeItem = asideDefaultItem.dataset.itemName;
      const { sectionTitle, sectionItems } = openListItems(activeItem);
      section.replaceChildren(sectionTitle, sectionItems);
    });
  });

  // document.addEventListener("click", (e) => {
  //   //if user clicks on lists on left side...

  //   //if user clicks on list item  user gets to edit and updates array
  //   if (e.target.closest(".section-list-item")) {
  //     const parent = e.target.closest(".section-list-item");
  //     const child = parent.querySelector("label");
  //     let initialContent = "";
  //     child.contentEditable = "true";
  //     child.addEventListener(
  //       "focus",
  //       () => (initialContent = child.textContent),
  //     );
  //     child.addEventListener("blur", () => {
  //       if (child.textContent !== initialContent) {
  //         console.log("changed to", child.textContent);
  //         const title =
  //           document.querySelector(".section-list-span").textContent;
  //         const labels = [...document.querySelectorAll("label")];
  //         const updatedLabels = labels.map((label) => label.textContent);
  //         localStorage.setItem(title, JSON.stringify(updatedLabels));
  //         console.log(updatedLabels);
  //         //if every label is full with text, add a new blank item
  //         updatedLabels;
  //       }
  //     });
  //     child.focus();
  //   }

  //   //if all items have something written create a blank section item
  // });
}
