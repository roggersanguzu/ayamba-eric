"use client";
import { useState } from "react";
import { workExperience, leadershipExperience } from "@/lib/work-experience";
import { experienceId } from "@/lib/organizations";
import OrganizationLogo from "./organization-logo";
const roles = [...workExperience, ...leadershipExperience].filter(
  (role, index, all) =>
    all.findIndex((item) => item.organization === role.organization) === index,
);
export default function OrganizationRail() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`organization-rail ${paused ? "is-paused" : ""}`}>
      <div className="organization-rail-heading">
        <span>THE ORGANIZATIONS ALONG THE WAY</span>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={
            paused
              ? "Play organization animation"
              : "Pause organization animation"
          }
        >
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
      <div className="organization-rail-window">
        <div className="organization-rail-track">
          {[0, 1].map((copy) => (
            <div
              className="organization-rail-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {roles.map((role) => (
                <a
                  key={role.organization}
                  href={`#${experienceId(role.organization, role.role)}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                >
                  <OrganizationLogo name={role.organization} />
                  <span>{role.organization}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
