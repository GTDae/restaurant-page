// The Contact tab.
import { element } from "./dom.js";

const HOURS = [
  ["Wednesday to Friday", "16:00 to 22:00"],
  ["Saturday", "12:00 to 22:00"],
  ["Sunday", "12:00 to 16:00"],
  ["Monday and Tuesday", "Closed"],
];

export default function loadContact(content) {
  const page = element("div", "", "page contact");

  const hours = element("dl", "", "hours");
  for (const [days, times] of HOURS) {
    hours.append(element("dt", days), element("dd", times));
  }

  page.append(
    element("h1", "Contact"),
    element("p", "Die Vuurplek is not a real restaurant. It was made for a course project, so there is no address to visit and no number to call.", "lede"),
    element("h2", "Hours"),
    hours,
    element("h2", "Bookings"),
    element("p", "If it were real, we would tell you to come early and bring a jersey. It gets cold when the sun goes."),
  );

  content.append(page);
}
