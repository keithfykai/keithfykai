import { FaGithub, FaLinkedin } from "react-icons/fa";

const contacts = [
  { label: "GitHub", href: "https://github.com/keithfykai", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/keith-lim-en-kai/", icon: FaLinkedin },
];

export function ContactMe() {
  return (
    <section id="contact-me" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="glass-card rounded-[36px] px-6 py-14 text-center">
        <h2 className="title-section mb-8">Contact Me</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {contacts.map(({ label, href, icon }) => {
            const Icon = icon;
            return (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
              <Icon className="text-xl" aria-hidden="true" /> {label}
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
