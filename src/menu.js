// The Menu tab.
import { element } from "./dom.js";

// The menu is data. The function below turns data into elements, so adding a
// dish means adding one line here and touching nothing else.
const SECTIONS = [
  {
    title: "From the fire",
    dishes: [
      { name: "Karoo lamb chops", detail: "Three chops, coarse salt, nothing else", price: 245 },
      { name: "Boerewors roll", detail: "House wors, tomato and onion smoor", price: 95 },
      { name: "Snoek", detail: "Open on the grid with apricot jam and butter", price: 210 },
    ],
  },
  {
    title: "On the side",
    dishes: [
      { name: "Braaibroodjie", detail: "Cheese, tomato, onion and chutney", price: 55 },
      { name: "Pap and chakalaka", detail: "Stywe pap with a spicy relish", price: 60 },
      { name: "Roosterkoek", detail: "Bread baked on the coals, with butter", price: 40 },
    ],
  },
  {
    title: "To finish",
    dishes: [
      { name: "Malva pudding", detail: "Warm, with custard", price: 75 },
      { name: "Melktert", detail: "A slice, with cinnamon", price: 60 },
    ],
  },
];

function createDish(dish) {
  const item = element("li", "", "dish");
  const text = element("div");
  text.append(element("h3", dish.name), element("p", dish.detail));
  item.append(text, element("span", `R${dish.price}`, "price"));
  return item;
}

export default function loadMenu(content) {
  const page = element("div", "", "page menu");
  page.append(element("h1", "Menu"));

  for (const section of SECTIONS) {
    const list = element("ul", "", "dishes");
    list.append(...section.dishes.map(createDish));
    page.append(element("h2", section.title), list);
  }

  content.append(page);
}
