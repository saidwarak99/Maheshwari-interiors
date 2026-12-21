import { describe, expect, it } from "vitest";
import { contentRepo } from "@content/repositories";

describe("Content Repositories (Database-Free Local Implementation)", () => {
  it("excludes unverified projects from public portfolio queries", async () => {
    const publicProjects = await contentRepo.portfolio.listPublishedProjects();
    expect(publicProjects).toEqual([]);

    const stubBySlug = await contentRepo.portfolio.getPublishedProjectBySlug(
      "dev-placeholder-residence"
    );
    expect(stubBySlug).toBeNull();
  });

  it("keeps unverified contacts null and socials empty until client sign-off", async () => {
    const info = await contentRepo.business.getBusinessInfo();
    expect(info.brandName).toBe("Maheshwari Interior Works");
    expect(info.verifiedContacts.whatsapp.value).toBeNull();
    expect(info.verifiedContacts.phone.value).toBeNull();
    expect(info.verifiedContacts.email.value).toBeNull();
    expect(info.verifiedContacts.studioAddress.value).toBeNull();
    expect(info.socials).toEqual([]);
  });

  it("supports deterministic catalogue filtering and search", async () => {
    const allDesigns = await contentRepo.catalogue.listDesigns();
    expect(allDesigns.length).toBeGreaterThanOrEqual(2);
    expect(allDesigns.every((d) => d.provenance === "conceptual-placeholder")).toBe(true);

    const kitchens = await contentRepo.catalogue.listDesigns({ roomCategoryId: "room-kitchen" });
    expect(kitchens).toHaveLength(1);
    expect(kitchens[0]?.slug).toBe("charcoal-oak-kitchen-concept");

    const searched = await contentRepo.catalogue.listDesigns({ search: "travertine" });
    expect(searched).toHaveLength(1);
    expect(searched[0]?.slug).toBe("ivory-travertine-living-concept");
  });

  it("exposes all six provisional service categories", async () => {
    const services = await contentRepo.services.listServices();
    expect(services).toHaveLength(6);
    expect(services.every((s) => s.status === "provisional-pending-client")).toBe(true);
  });
});
