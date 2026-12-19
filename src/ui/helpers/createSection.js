import createSectionItems from "./createSectionItems.js";
import createSectionTitle from "./createSectionTitle.js";

export default function createSection(data) {
  const section = document.createElement("section");
  section.id = "section";

  const defaultItem = data.find((item) => item.projectName);
  const sectionTitle = createSectionTitle(defaultItem);
  const sectionItems = createSectionItems(defaultItem);

  section.append(sectionTitle, sectionItems);

  return section;
}
