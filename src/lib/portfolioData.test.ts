import test from "node:test";
import assert from "node:assert/strict";
import { portfolioData } from "../constants/portfolioData";
import { dictionaries } from "./i18n";

test("portfolioData exposes 3 verified projects with <=4 tech tags each", () => {
  assert.equal(portfolioData.projects.length, 3);
  assert.deepEqual(
    portfolioData.projects.map((project) => project.id),
    ["dashboard", "vellura", "augma"]
  );

  for (const project of portfolioData.projects) {
    assert.ok(project.technologies.length > 0 && project.technologies.length <= 4);
    assert.ok(project.liveUrl.startsWith("https://"));
    assert.ok(project.repoUrl.startsWith("https://github.com/Nattitor/"));
  }
});

test("project technologies and links match audited repo evidence", () => {
  const [dashboard, vellura, augma] = portfolioData.projects;

  assert.deepEqual(dashboard.technologies, ["Next.js", "TypeScript", "SQLite", "Tailwind CSS"]);
  assert.ok(!dashboard.technologies.includes("Supabase"));
  assert.ok(!dashboard.technologies.includes("Recharts"));
  assert.equal(dashboard.image?.src, "/images/projects/nattitor-operations.webp");

  assert.deepEqual(vellura.technologies, ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"]);
  assert.equal(vellura.image?.src, "/images/projects/vellura-preview.webp");

  assert.deepEqual(augma.technologies, ["React", "Vite", "Tailwind CSS", "JavaScript"]);
  assert.equal(augma.liveUrl, "https://augma-project.nattitor.workers.dev");
  assert.ok(!augma.liveUrl.includes("augmacore.xyz"));
  assert.equal(augma.image.src, "/images/projects/augma-preview.webp");
});

test("Spanish and English dictionaries define complete copy for every project", () => {
  for (const lang of ["es", "en"] as const) {
    const items = dictionaries[lang].projects.items;
    for (const project of portfolioData.projects) {
      const entry = items[project.id];
      assert.ok(entry.title.length > 0);
      assert.ok(entry.category.length > 0);
      assert.ok(entry.description.length > 0);
      assert.ok(entry.highlights.length >= 2);
    }
    assert.equal(items.dashboard.title, "Nattitor Operations");
    assert.equal(items.augma.title, "Augma Core");
    assert.ok("note" in items.vellura && items.vellura.note.length > 0);
    assert.ok(!("note" in items.augma));
  }
});
