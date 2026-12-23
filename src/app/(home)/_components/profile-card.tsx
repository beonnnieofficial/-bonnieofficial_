import { RemoteImage } from "@/components/ui/remote-image";
import { aboutColumns, favoriteColors, foodDetails, hobbyDetails, profileName } from "@/config/profile";
import { ProfileInfoTabs } from "./profile-info-tabs";

function About() {
  return (
    <div className="profile-list-block profile-about-block">
      {aboutColumns.map((column) => (
        <div key={column.heading} className="about-column">
          <h3>{column.heading}</h3>
          {column.rows.map(([label, value]) => (
            <p key={label}><span>{label}</span><strong>{value}</strong></p>
          ))}
          <div className="about-color-row">
            <span>{column.colorLabel}</span>
            <div className="color-swatches">
              {favoriteColors.map((color) => (
                <div key={color.en} className={`swatch-card ${color.className}`}>
                  <div className="swatch-inner">
                    <div className="swatch-color-box" />
                    <div className="swatch-info">
                      <span className="swatch-title-th">{color.th}</span>
                      <span className="swatch-title-en">{color.en}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Details({ groups }: { groups: typeof foodDetails }) {
  return (
    <div className="profile-list-block profile-detail-block">
      {groups.map((group) => (
        <div key={group.heading} className="detail-column">
          <h3>{group.heading}</h3>
          {group.items.map((item) => <p key={item}>{item}</p>)}
        </div>
      ))}
    </div>
  );
}

export function ProfileCard({ photo }: { photo: string }) {
  return (
    <section className="profile-card" aria-label="Bonnie profile">
      <div className="profile-card-head">
        <div className="profile-card-kicker">PROFILE</div>
        <h1>{profileName}</h1>
      </div>
      <div className="profile-card-body">
        <figure className="profile-photo-frame">
          <RemoteImage src={photo} alt="Bonnie Pattraphus Borattasuwan" width={400} priority />
        </figure>
        <ProfileInfoTabs
          tabs={[
            { id: "about", label: "About Her", content: <About /> },
            { id: "food", label: "Food", content: <Details groups={foodDetails} /> },
            { id: "hobby", label: "Hobby", content: <Details groups={hobbyDetails} /> },
          ]}
        />
      </div>
    </section>
  );
}
