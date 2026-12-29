"use client";

import { useRef } from "react";

// Add an entry here when a sample image is added to public/certificates.
const samples = {
  Laureate: ["Mathematics", "98%"],
  Scholar: ["Physics", "95%"],
};

export default function CertificateSample({ name }) {
  const dialog = useRef(null);
  if (!samples[name]) return <p className="certSoon">Sample coming soon</p>;
  const [subject, score] = samples[name];

  return (
    <>
      <button type="button" className="certButton" onClick={() => dialog.current.showModal()}>
        View certificate<span className="srOnly"> sample: {name}</span>
      </button>
      <dialog
        ref={dialog}
        className="certDialog"
        aria-label={`Sample ${name} certificate`}
        onClick={(event) => event.target === event.currentTarget && dialog.current.close()}
      >
        <div className="certDialogBody">
          <button type="button" className="certClose" onClick={() => dialog.current.close()}>
            Close ✕
          </button>
          <figure>
            <img
              src={`/certificates/${name.toLowerCase()}.jpg`}
              width={1536}
              height={1024}
              loading="lazy"
              alt={`Sample ${name} certificate for ${subject}, score ${score}`}
            />
            <figcaption>Sample {name} certificate</figcaption>
          </figure>
        </div>
      </dialog>
    </>
  );
}
