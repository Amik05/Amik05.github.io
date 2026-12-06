import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { Section, LinkButton } from "./Section";

const EMAIL = "amatianiu@gmail.com";

const ContactContent = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard blocked (e.g. non-https on a phone) — the mailto link still works
    }
  };

  return (
    <Section
      img="/orange.webp"
      alt="orange"
      title="contact me"
    >
      <div className="flex flex-wrap justify-center sm:justify-start gap-2">
        <LinkButton href={`mailto:${EMAIL}`}>
          <Mail size={16} />
          {EMAIL}
        </LinkButton>
        <button
          onClick={copy}
          aria-label="copy email address"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md cursor-pointer text-black/55 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span className="text-sm">{copied ? "copied" : "copy"}</span>
        </button>
      </div>
    </Section>
  );
};

export default ContactContent;
