import React, { useEffect, useRef } from "react";
import { contact, profile } from "./portfolio";
import labels from "./labels";

export function Landing({ ride, express }) {
  const primary = useRef(null);
  useEffect(() => {
    primary.current?.focus({ preventScroll: true });
  }, []);
  const [first, ...rest] = profile.name.split(" ");
  return (
    <div className="landing-veil">
      <main className="glass landing-card" aria-labelledby="landing-name">
        <div className="landing-photo">
          <img {...profile.cutout} width="374" height="374" decoding="async" />
        </div>
        <div className="landing-copy">
          <h1 id="landing-name" className="landing-name">
            <span>{first}</span> <span>{rest.join(" ")}</span>
          </h1>
          <p className="landing-intro">{profile.intro}</p>
          <nav aria-label={labels.landing.links}>
            <ul className="landing-links">
              <li>
                <a href={contact.resume.href} download>
                  {contact.resume.label}
                </a>
              </li>
              {contact.links
                .filter((link) => link.id !== "leetcode")
                .map((link) => (
                  <li key={link.id}>
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              <li>
                <a href={"mailto:" + contact.email}>{labels.landing.email}</a>
              </li>
            </ul>
          </nav>
          <div className="landing-actions">
            <button
              ref={primary}
              type="button"
              className="btn btn-primary"
              onClick={ride}
            >
              {labels.landing.ride}
              <span aria-hidden="true" className="btn-arrow" />
            </button>
            <button type="button" className="btn btn-ghost" onClick={express}>
              {labels.landing.express}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
