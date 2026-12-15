import { person, links } from "@/content/profile";

// Temporary page: it only proves that the content file, TypeScript and the static
// build work together. The real homepage comes after the design is approved.
export default function Home() {
  return (
    <main>
      <h1>{person.name}</h1>
      <p>{person.headline.en}</p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
