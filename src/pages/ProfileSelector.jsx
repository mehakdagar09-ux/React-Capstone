import { useState } from "react";
import { useApp } from "../Context/AppContext";
import "./ProfileSelector.css";

const ProfileSelector = () => {
  const { profiles, setCurrentProfile, navigate } = useApp();
  const [hoveredId, setHoveredId] = useState(null);
  const [pinMode, setPinMode] = useState(false);
  const [pin, setPin] = useState("");
  const [targetProfile, setTargetProfile] = useState(null);

  const handleSelect = (profile) => {
    if (profile.isAdd) return;
    if (profile.id === 1) {
      setTargetProfile(profile);
      setPinMode(true);
    } else {
      setCurrentProfile(profile);
      navigate("home");
    }
  };

  const handlePinSubmit = () => {
    if (pin === "1234" || pin.length === 4) {
      setCurrentProfile(targetProfile);
      navigate("home");
    } else {
      setPin("");
    }
  };

  return (
    <div className="profiles-page">
      <div className="profiles-page__bg" />

      <div className="profiles-page__content">
        {!pinMode ? (
          <>
            <h1 className="profiles-page__heading">Who's Watching?</h1>
            <p className="profiles-page__sub">Select your profile to continue</p>

            <div className="profiles-grid">
              {profiles.map(profile => (
                <button
                  key={profile.id}
                  className={`profile-card ${hoveredId === profile.id ? "profile-card--hovered" : ""} ${profile.isAdd ? "profile-card--add" : ""}`}
                  onMouseEnter={() => setHoveredId(profile.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => handleSelect(profile)}
                >
                  <div
                    className="profile-card__avatar"
                    style={{ background: profile.isAdd ? "transparent" : profile.color }}
                  >
                    <span className="profile-card__emoji">{profile.avatar}</span>
                    {profile.isKids && <span className="profile-card__kids-badge">KIDS</span>}
                    {!profile.isAdd && profile.id === 1 && (
                      <span className="profile-card__lock">🔒</span>
                    )}
                  </div>
                  <span className="profile-card__name">{profile.name}</span>
                  {!profile.isAdd && (
                    <div className="profile-card__glow" style={{ background: profile.color }} />
                  )}
                </button>
              ))}
            </div>

            <button className="profiles-page__manage-btn">Manage Profiles</button>
          </>
        ) : (
          <div className="pin-modal page-enter">
            <div
              className="pin-modal__avatar"
              style={{ background: targetProfile?.color }}
            >
              {targetProfile?.avatar}
            </div>
            <h2 className="pin-modal__name">{targetProfile?.name}</h2>
            <p className="pin-modal__label">Enter your PIN</p>

            <div className="pin-modal__inputs">
              {[0,1,2,3].map(i => (
                <div
                  key={i}
                  className={`pin-dot ${pin.length > i ? "pin-dot--filled" : ""}`}
                />
              ))}
            </div>

            <div className="pin-modal__keypad">
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((k, i) => (
                <button
                  key={i}
                  className={`pin-key ${k === "" ? "pin-key--empty" : ""}`}
                  onClick={() => {
                    if (k === "⌫") { setPin(p => p.slice(0, -1)); return; }
                    if (k === "") return;
                    const next = pin + k;
                    setPin(next);
                    if (next.length === 4) {
                      setTimeout(() => handlePinSubmit(), 200);
                    }
                  }}
                  disabled={k === "" || (pin.length >= 4 && k !== "⌫")}
                >
                  {k}
                </button>
              ))}
            </div>

            <p className="pin-modal__hint">Use any 4-digit PIN (try 1234)</p>
            <button className="pin-modal__back" onClick={() => { setPinMode(false); setPin(""); }}>
              ← Back to Profiles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSelector;