import { useParams } from "react-router-dom";
import { ContentPage } from "./ContentPage";
import type { TabKey } from "./ContentPage";

const VALID: TabKey[] = [
  "profile", "skills", "projects", "services", "certifications",
  "timeline", "method", "softSkills", "ui", "raw",
];

export function ContentSectionPage() {
  const { section } = useParams<{ section: string }>();
  const resolved = (VALID.includes(section as TabKey) ? section : "profile") as TabKey;
  return <ContentPage section={resolved} />;
}
