import { Link } from "@tanstack/react-router";
import {
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";

type SocialProfile = {
  name: string;
  url: string;
  label: string;
  icon: React.ReactNode;
};

const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin size={18} />,
  Instagram: <Instagram size={18} />,
  Facebook: <Facebook size={18} />,
  YouTube: <Youtube size={18} />,
  "X (Twitter)": <Twitter size={18} />,
  WhatsApp: <MessageCircle size={18} />,
  Email: <Mail size={18} />,
  Phone: <Phone size={18} />,
};

type AnimatedSocialIconsProps = {
  profiles: Array<{
    name: string;
    url: string;
    label: string;
  }>;
  /** Animation variant */
  variant?: "pulse" | "float" | "magnetic";
};

export function AnimatedSocialIcons({
  profiles,
  variant = "pulse",
}: AnimatedSocialIconsProps) {
  return (
    <div
      className="sg-social-icons"
      data-social-variant={variant}
      aria-label="Official social channels"
    >
      {profiles.map(({ name, url, label }) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="sg-social-icon"
          aria-label={label}
          title={name}
          data-social-variant={variant}
        >
          <span className="sg-social-icon-inner">
            {SOCIAL_ICON_MAP[name] || name.charAt(0)}
          </span>
          <span className="sr-only">{name}</span>
        </a>
      ))}
    </div>
  );
}
