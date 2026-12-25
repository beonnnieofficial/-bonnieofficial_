import { RemoteImage } from "@/components/ui/remote-image";
import { Bilingual } from "@/components/ui/t";
import type { Profile, ProfileGroup } from "@/lib/sheets/types";
import { ProfileInfoTabs } from "./profile-info-tabs";

function About({ info, colors }: Pick<Profile, "info" | "colors">) {
  const columns = [
    { lang: "th", rows: info.map((f) => [f.labelTh, f.valueTh]), colorLabel: colors.labelTh },
    { lang: "en", rows: info.map((f) => [f.labelEn, f.valueEn]), colorLabel: colors.labelEn },
  ];
  return (
    <div className="profile-list-block profile-about-block">
      {columns.map((column) => (
        <div key={column.lang} lang={column.lang} className={`about-column only-${column.lang}`}>
          {column.rows.filter(([label]) => label).map(([label, value]) => (
            <p key={label}><span>{label}</span><strong>{value}</strong></p>
          ))}
          {colors.items.length > 0 ? (
            <div className="about-color-row">
              <span>{column.colorLabel}</span>
              <div className="color-swatches">
                {colors.items.map((color) => (
                  <div key={`${color.th}-${color.en}`} className="swatch-card" style={{ color: color.hex }}>
                    <div className="swatch-inner">
                      <div className="swatch-color-box" />
                      <div className="swatch-info">
                        <span className="swatch-title-th only-th">{color.th}</span>
                        <span className="swatch-title-en only-en">{color.en}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Details({ groups }: { groups: ProfileGroup[] }) {
  return (
    <div className="profile-list-block profile-detail-block">
      {groups.map((group) => (
        <div key={group.heading} className="detail-column">
          <h3><Bilingual text={group.heading} /></h3>
          {group.items.map((item) => <p key={item}><Bilingual text={item} /></p>)}
        </div>
      ))}
    </div>
  );
}

type Props = { name: string; photo: string; profile: Profile };

export function ProfileCard({ name, photo, profile }: Props) {
  const tabs = [
    { id: "about", label: "About Bonnie", content: <About info={profile.info} colors={profile.colors} /> },
  ];
  if (profile.food.length > 0) {
    tabs.push({ id: "food", label: "Food", content: <Details groups={profile.food} /> });
  }
  if (profile.hobby.length > 0) {
    tabs.push({ id: "hobby", label: "Hobby", content: <Details groups={profile.hobby} /> });
  }

  return (
    <section className="profile-card" aria-label="Bonnie profile">
      <div className="profile-card-head">
        <div className="profile-card-kicker">PROFILE</div>
        <h1>{name}</h1>
      </div>
      <div className="profile-card-body">
        <figure className="profile-photo-frame">
          <RemoteImage src={photo} alt={name} width={400} priority />
        </figure>
        <ProfileInfoTabs tabs={tabs} />
      </div>
    </section>
  );
}
