import { site } from "@/content/site";
import { ghost } from ".";

export function Social() {
  const links = [["GitHub", site.github], ["LinkedIn", site.linkedin], ["Email", site.email && `mailto:${site.email}`]].filter(([, u]) => u);
  return <>{links.map(([label, url]) => <a key={label} className={ghost} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}</>;
}
