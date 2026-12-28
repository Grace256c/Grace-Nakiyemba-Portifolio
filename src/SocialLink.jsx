import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Mail } from "lucide-react";

const brands = { GitHub: faGithub, LinkedIn: faLinkedin };

/** @param {{href: string, label: "Email" | keyof typeof brands}} props */
export function SocialLink({ href, label }) {
  const icon = label === "Email" ? null : brands[label].icon;
  return (
    <a className="socialLink" href={href}>
      {icon ? (
        <svg aria-hidden="true" viewBox={`0 0 ${icon[0]} ${icon[1]}`} fill="currentColor">
          <path d={String(icon[4])} />
        </svg>
      ) : (
        <Mail aria-hidden="true" strokeWidth={1.8} />
      )}
      {label}
    </a>
  );
}
