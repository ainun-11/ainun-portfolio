import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("public CV opens in a new tab and downloads the unchanged PDF", async ({ page, request }) => {
  await page.goto("/");
  const cv = page.getByRole("link", { name: "Curriculum Vitae (PDF, opens in a new tab)", exact: true });
  await expect(cv).toHaveAttribute("href", "/Atika_Hossain_Ainun_CV.pdf");
  await expect(cv).toHaveAttribute("target", "_blank");
  await expect(cv).toHaveAttribute("rel", "noopener noreferrer");
  const response = await request.get("/Atika_Hossain_Ainun_CV.pdf");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(await response.body()).toEqual(await readFile("public/Atika_Hossain_Ainun_CV.pdf"));
  const popupPromise = page.waitForEvent("popup");
  await cv.click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/Atika_Hossain_Ainun_CV\.pdf$/);
  await popup.close();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download Curriculum Vitae (PDF)", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Atika_Hossain_Ainun_CV.pdf");
  const path = await download.path();
  expect(await readFile(path!)).toEqual(await response.body());
});

test("research, prospective interests, metadata and overlapping journey stay distinct", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Atika Hossain Ainun");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://atikaainun.vercel.app");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Atika Hossain Ainun");
  await expect(page.locator(".hero-identity")).toHaveCount(0);
  await page.locator(".hero-actions").getByRole("link", { name: "Research", exact: true }).click();
  await expect(page).toHaveURL(/#research$/);
  await expect(page.locator(".research-entry")).toHaveCount(4);
  await expect(page.locator(".research-emerging")).toHaveText("Emerging research interest");
  await expect(page.locator(".research-directions")).toContainText("prospective directions, rather than completed studies");
  await expect(page.locator(".research-status")).toHaveText("Ongoing research; first-authored manuscript under peer review.");
  await expect(page.locator(".research-entry a")).toHaveCount(0);
  await expect(page.locator(".journey-timeline .experience")).toHaveCount(5);
  await expect(page.locator('.journey-timeline .experience[data-active="true"]')).toHaveCount(2);
  await expect(page.locator(".favorite-books li")).toHaveCount(4);
  await expect(page.locator("body")).not.toContainText("glosper.dev");
});
