import { site } from "@/content/site";
import { projects, skills } from "@/content/data";

const list = (a: string[]) => a.join(", ");
export const context = () =>
  `Owner: ${site.name}, ${site.title}. Availability: ${site.availability || "not stated"}.
Skill areas: ${skills.map(([k, v]) => `${k}: ${list(v)}`).join("; ")}.
Projects: ${projects.map((p) => `${p.title} (${p.status}): ${p.summary} Notes: ${p.notes.join(" ")}`).join(" | ")}
Contact: the /contact page. Resume: the /resume page.`;

/** Built-in answers, used when no AI key is configured. */
export function localAnswer(q: string): string {
  const t = q.toLowerCase();
  const has = (r: RegExp) => r.test(t);
  const project = projects.find((p) => t.includes(p.title.toLowerCase()) || t.includes(p.slug.split("-")[0]));
  if (project) return `${project.title} (${project.status}): ${project.summary} More at /projects/${project.slug}`;
  if (has(/\b(hi|hello|hey|salam|assalam)/)) return `Hello! Ask me about ${site.name}'s skills, projects, resume or how to get in touch.`;
  if (has(/project|work|built|portfolio/)) return `Projects: ${list(projects.map((p) => p.title))}. See /projects.`;
  if (has(/skill|tech|stack|python|sql|react|know/)) return skills.map(([k, v]) => `${k}: ${list(v)}`).join("\n");
  if (has(/contact|hire|email|whatsapp|reach|freelance|price|rate|available/))
    return `${site.availability ? site.availability + ". " : ""}Use the form at /contact or the WhatsApp button.`;
  if (has(/resume|cv|education|experience|certif/)) return "See /resume for the details the owner has published.";
  if (has(/who|about/)) return `${site.name} is an ${site.title} interested in AI applications, machine learning, chatbots and automation. See /about.`;
  return "I can answer questions about skills, projects, the resume and contact options. For anything else, please use /contact.";
}
