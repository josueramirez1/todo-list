import openListItems from "../openListItems.js";

export default function handleSectionItemEvent(e, dataListObj) {
  let initialContent = "";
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
      const section = document.querySelector("#section");
      console.log(section);
      openListItems(dataListObj, objInFocus.title);
    }
  });
  child.focus();
}
