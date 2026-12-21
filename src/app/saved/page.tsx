import { RouteStub } from "@components/layout/RouteStub";

export const metadata = {
  title: "Saved Designs",
};

export default function SavedDesignsPage() {
  return (
    <RouteStub
      routePath="/saved"
      phase="Phase 4"
      eyebrow="Local Shortlist"
      title="Saved Design Shortlist"
      summary="Phase 4 will read shortlisted design IDs safely from localStorage key miw:saved:v1 with graceful fallback when storage is disabled."
      requirementsNote="No user accounts, database persistence, or cross-device sync. Shortlisted titles can be passed into the consultation handoff."
    />
  );
}
