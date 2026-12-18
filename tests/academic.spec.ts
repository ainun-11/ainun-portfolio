import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("public CV remains available as the unchanged PDF", async ({ request }) => {
  const response = await request.get("/Atika_Hossain_Ainun_CV.pdf");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(await response.body()).toEqual(await readFile("public/Atika_Hossain_Ainun_CV.pdf"));
});

test("research, prospective interests, metadata and overlapping journey stay distinct", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Atika Hossain Ainun");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://atikaainun.vercel.app");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Atika Hossain Ainun");
  await expect(page.locator(".hero-identity")).toHaveCount(0);
  await page.locator(".hero-actions").getByRole("link", { name: "Research", exact: true }).click();
  await expect(page).toHaveURL(/#research$/);
  await expect(page.locator(".research-experience, .research-entry")).toHaveCount(0);
  await expect(page.locator(".research-emerging")).toHaveText("Emerging research interest");
  await expect(page.locator(".research-directions")).toContainText("prospective directions, rather than completed studies");
  await expect(page.locator(".research-entry a")).toHaveCount(0);
  await expect(page.locator(".journey-timeline .experience")).toHaveCount(5);
  await expect(page.locator('.journey-timeline .experience[data-active="true"]')).toHaveCount(2);
  await expect(page.locator(".favorite-books li")).toHaveCount(4);
  await expect(page.locator("body")).not.toContainText("glosper.dev");
});
