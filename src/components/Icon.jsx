import { Icon as IconifyIcon } from "@iconify/react";
import collection from "../data/tabler-icons.json";

// Official Tabler icon data is bundled so controls never wait on an icon API.
const icons = Object.fromEntries(Object.entries(collection.icons).map(([name, icon]) => [
  `${collection.prefix}:${name}`,
  { width: collection.width, height: collection.height, ...icon },
]));

export function Icon({ icon, ...props }) {
  return <IconifyIcon icon={typeof icon === "string" ? icons[icon] : icon} aria-hidden="true" {...props} />;
}
