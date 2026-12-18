import { projects } from "./logic/projects.js";
import "./styles.css";
import home from "./ui/home.js";

function init() {
  home(projects);
}

init();
