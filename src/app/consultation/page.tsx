import { RouteStub } from "@components/layout/RouteStub";

export const metadata = {
  title: "Consultation",
};

export default function ConsultationPage() {
  return (
    <RouteStub
      routePath="/consultation"
      phase="Phase 6"
      eyebrow="Direct Handoff"
      title="Start a Project Consultation"
      summary="Phase 6 will provide local validation for name, contact, location, and project requirements, then open an encoded WhatsApp or mailto handoff."
      requirementsNote="Personal enquiry fields are never persisted on a server. Requires verified WhatsApp Business number or studio email before launch."
    />
  );
}
