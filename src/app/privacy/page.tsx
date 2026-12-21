import { RouteStub } from "@components/layout/RouteStub";

export const metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <RouteStub
      routePath="/privacy"
      phase="Phase 6"
      eyebrow="Data Handling"
      title="Privacy & Data Handling"
      summary="Maheshwari Interior Works runs without user accounts, server-side personal databases, or third-party behavioral analytics trackers."
      requirementsNote="Only design shortlist IDs are stored locally in browser storage (miw:saved:v1). Consultation text is formatted locally for user-initiated WhatsApp or email handoff."
    />
  );
}
