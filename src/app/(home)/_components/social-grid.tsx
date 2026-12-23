import { RemoteImage } from "@/components/ui/remote-image";
import type { Social } from "@/lib/sheets/types";

export function SocialGrid({ heading, socials }: { heading: string; socials: Social[] }) {
  return (
    <section className="social-section">
      <h2 className="social-label">{heading}</h2>
      <div className="social-grid">
        {socials.map((s) => (
          <div key={s.platform}>
            <div className="s-name">{s.platform}</div>
            <a href={s.link || undefined} target="_blank" rel="noopener noreferrer" className="social-link">
              <div className="social-thumb-wrap">
                {s.image ? <RemoteImage src={s.image} alt={s.platform} width={200} className="social-thumb" /> : null}
                {s.followers ? (
                  <div className="follower-bar">
                    <span className="follower-count">{s.followers}</span>
                    <span className="follower-label">followers</span>
                  </div>
                ) : null}
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
