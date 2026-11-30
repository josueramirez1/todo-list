import openListItems from "../openListItems.js";

export default function handleSectionItemEvent(e, dataListObj) {
  let initialContent = "";
  let listDiv;
  let section = document.querySelector("#section");

  const parent = e.target.closest(".section-list-item");
  const child = [...parent.children].find((c) => c.closest("label"));
  child.contentEditable = "true";
  child.addEventListener("focus", () => (initialContent = child.textContent));
  child.addEventListener("blur", () => {
    if (child.textContent !== initialContent) {
      const sectionTitle =
        document.querySelector(".section-list-span").textContent;
      const labels = [...document.querySelectorAll("label")];
      const updatedLabels = labels.map((label) => label.textContent);
      const objInFocus = dataListObj.find((obj) => (obj.title = sectionTitle));
      objInFocus.listItems = updatedLabels;
      listDiv = openListItems(dataListObj, objInFocus.title);
      section.replaceChildren();
      section.append(listDiv.sectionTitle, listDiv.sectionItems);
    }
  });
  child.focus();
  return section;
}
