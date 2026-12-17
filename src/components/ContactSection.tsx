import { ArrowUp, ArrowUpRight } from "lucide-react";
import { personal } from "@/content/portfolio";
import { PixelGarden, Shell } from "./Ocean";
import { SocialLinks } from "./SocialLinks";

export function ContactSection() {
  return (
    <footer
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <PixelGarden className="footer-garden footer-garden-left" />
      <PixelGarden className="footer-garden footer-garden-right" />
      <div className="section-wrap contact-inner">
        <Shell className="contact-shell" />
        <h2 id="contact-title">
          Let’s <em>connect.</em>
        </h2>
        <p>
          For research, design, and development enquiries.
        </p>
        <div className="contact-emails">
          {[personal.profiles.email, personal.profiles.studioEmail].filter(Boolean).map((email, index) => (
            <div key={email}>
              {index > 0 && <span className="contact-email-divider">or</span>}
              <a className="contact-email" href={`mailto:${email}`}>
                {email}<ArrowUpRight size={20} />
              </a>
            </div>
          ))}
        </div>
        <SocialLinks footer />
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {personal.name}
          </span>
          <a href="#home">
            Back to the surface <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
