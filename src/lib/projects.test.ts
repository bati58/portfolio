import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { archiveProjects, featuredProjects, projects } from "./projects";

describe("Portfolio content", () => {
  it("includes all project URLs in the archive", () => {
    expect(archiveProjects.map((p) => p.slug).sort()).toEqual([
      "brana-leather",
      "ecommerce",
      "finance",
      "moviehub",
      "pharmaflow",
      "selam-beauty",
      "smile-speciality",
      "usms",
      "yourstech-coffee-shop",
      "youtube",
    ]);
  });

  it("features only published software projects", () => {
    expect(featuredProjects.length).toBeGreaterThan(0);
    for (const project of featuredProjects) {
      expect(projects).toContain(project);
      expect(project.kind).toBe("software");
    }
  });

  it.each(projects)("includes the assets and descriptions for $slug", (project) => {
    expect(project.gallery.length).toBeGreaterThan(0);
    const assets = [project.cover, ...project.gallery.map((image) => image.src)];
    for (const path of assets) {
      expect(existsSync(join(process.cwd(), "public", path)), path).toBe(true);
    }
    for (const image of project.gallery) {
      expect(image.caption.trim()).not.toBe("");
      expect(image.alt.trim()).not.toBe("");
    }
  });
});
