// The Home tab. Exports one function that builds the tab and puts it on the page.
import fireImage from "./fire.svg"; // webpack turns this into the image's path in dist
import { element } from "./dom.js";

export default function loadHome(content) {
  const page = element("div", "", "page home");

  const image = element("img");
  image.src = fireImage;
  image.alt = "A fire burning on two logs";
  image.width = 160;
  image.height = 160;

  page.append(
    image,
    element("h1", "Die Vuurplek"),
    element("p", "Wood fire cooking in the Karoo. No gas, no shortcuts, no hurry.", "lede"),
    element("p", "We light the fire at four. The meat goes on when the coals say so, and not a minute before."),
  );

  content.append(page);
}
