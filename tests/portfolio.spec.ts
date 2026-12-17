import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { currentVerse } from "../src/content/portfolio";

test("renders the portfolio without overflow, missing images, or runtime errors", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Atika HossainAinun.",
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await expect(page.locator(".mascot-float img")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".mascot-float img")
        .evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
    )
    .toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.evaluate(async () => {
    for (const image of document.images) {
      image.loading = "eager";
    }
    await Promise.all(
      Array.from(document.images).map((image) => image.decode()),
    );
  });
  await page.screenshot({
    path: `.local/screenshots/${testInfo.project.name}.png`,
    fullPage: true,
  });
  await expect(
    page.getByRole("link", { name: "LinkedIn", exact: true }).first(),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/atika-h-ainun/");
  await expect(page.getByRole("link", { name: "ORCID", exact: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Email", exact: true })).toHaveCount(0);
  await expect(page.locator(".contact-email")).toHaveAttribute("href", "mailto:atikaainun11@gmail.com");
  await expect(page.getByRole("link", { name: "CV", exact: true })).toHaveCount(
    2,
  );
  expect(errors).toEqual([]);
  const footerShell = await page.locator(".contact-shell").boundingBox();
  expect(footerShell?.width).toBeLessThanOrEqual(48);
});

test("four design and development projects filter separately from research", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Design", exact: true }).click();
  await expect(page.locator(".project-card h3")).toHaveText(["Kovira", "Yummunity"]);
  const kovira = page.locator(".project-studio");
  await expect(kovira).toContainText("Product Design · Glosper Studio");
  await expect(kovira.locator(".project-primary")).toHaveAttribute("href", "https://github.com/Glospers/Kovira");
  await expect(kovira.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", "https://github.com/ainun-11/Kovira");
  const yummunity = page.locator(".project-card").filter({ hasText: "Yummunity" });
  await expect(yummunity.locator(".project-role a")).toHaveText("Glosper Studio");
  await page.getByRole("button", { name: "Development", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(3);
  await expect(page.locator(".project-card h3")).toHaveText(["Yummunity", "Scribbler", "TravelStay Bangladesh"]);
  await expect(page.locator(".project-travel .project-primary")).toHaveAttribute("href", "https://github.com/ainun-11/travelstay-bangladesh");
  await expect(page.getByRole("button", { name: "Manuscripts", exact: true })).toHaveCount(0);
  await page
    .getByRole("group", { name: "Filter projects" })
    .getByRole("button", { name: "All" })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(4);
  await expect(yummunity).toHaveCount(1);
  await expect(page.locator(".research-details, .project-card details")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/Explore this research|Explore my research|Methodology/);
});

test("bookshelf has exactly three selectable books", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".book")).toHaveCount(3);
  await expect(page.locator(".book-1")).toHaveAttribute("aria-pressed", "true");
  await page.locator(".book-2").click();
  await expect(page.locator("#book-description")).toContainText("Next read");
  await page.locator(".book-0").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#book-description")).toContainText(
    "Previous read",
  );
  await expect(page.locator("#book-description")).toContainText("Esther Hicks and Jerry Hicks");
});

test("navigation works and accessibility scan passes", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
  }
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Research", exact: true })
    .click();
  await expect(page).toHaveURL(/#research$/);
  await expect(page.locator('nav a[href="#research"]')).toHaveAttribute(
    "aria-current",
    "location",
  );
  if (testInfo.project.name !== "mobile") {
    await page.locator('nav a[href="#research"]').focus();
    await page.keyboard.press("Tab");
    await expect(page.locator('nav a[href="#projects"]')).toBeFocused();
    await expect.poll(() => page.locator(".nav-bubble").evaluate(bubble => {
      const marker = bubble.getBoundingClientRect();
      const label = document.activeElement!.getBoundingClientRect();
      return marker.top >= label.bottom - 4 &&
        Math.abs(marker.left + marker.width / 2 - label.left - label.width / 2) < 2;
    })).toBe(true);
    await page.locator('nav a[href="#research"]').focus();
  }
  if (testInfo.project.name === "mobile")
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    scan.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
});

test("the owner's quote stays unchanged across midnight", async ({
  page,
}) => {
  const before = new Date(2026, 11, 16, 23, 59, 0);
  await page.clock.install({ time: before });
  await page.goto("/");
  await expect(page.locator(".verse-panel blockquote")).toHaveText(
    currentVerse.text,
  );
  await page.clock.fastForward(61000);
  await expect(page.locator(".verse-panel blockquote")).toHaveText(
    currentVerse.text,
  );
});

test("the underwater environment stays decorative and respects the motion switch", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".underwater-environment")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(
    await page
      .locator(".underwater-environment")
      .evaluate((element) => getComputedStyle(element).pointerEvents),
  ).toBe("none");
  await expect(
    page.locator('.ocean-habitat[data-visible="false"]'),
  ).not.toHaveCount(0);
  await page
    .getByRole("button", { name: "Disable decorative animations" })
    .click();
  await expect(page.locator(".ocean-site")).toHaveAttribute(
    "data-motion",
    "off",
  );
  expect(
    await page
      .locator(".underwater-environment")
      .evaluate(
        (element) =>
          element
            .getAnimations({ subtree: true })
            .filter((animation) => animation.playState === "running").length,
      ),
  ).toBe(0);
  await expect(page.locator(".free-swimmer img").first()).toHaveAttribute(
    "src",
    /ainun-fish/,
  );
});

test("public content is concise and preserves the personal corner", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Tools for making." }),
  ).toHaveCount(0);
  await expect(page.locator(".hero-background")).toContainText("BSc in Computer Science from BRAC University");
  await expect(page.locator(".studio-link")).toHaveAttribute("href", "https://glosperstudio.com/");
  await expect(page.locator("main")).not.toContainText(
    /Cover to come|Book details to come|original placeholder|haven’t been added|A new adventure, soon/,
  );
  await page.getByRole("link", { name: "Take a little play break" }).click();
  await expect(page).toHaveURL(/#aquarium$/);
  await page.getByRole("button", { name: "Start swimming" }).click();
  expect(await page.locator(".endless-bubble").count()).toBeGreaterThan(0);
  await expect(page.locator(".skills-section")).toHaveCount(0);
  await expect(page.locator(".crew-cat")).toHaveCount(3);
  await expect(page.locator(".crew-cat figcaption")).toHaveText([
    "Leona",
    "Mishti",
    "Serene",
  ]);
});
