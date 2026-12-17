import { test, expect } from "@playwright/test";
import { createSwimmer, swim, fishPose, mouth } from "../src/lib/swimming";

test("steering is time-based, bounded, and turns gradually", () => {
  const run = (dt: number) => {
    const fish = createSwimmer(350, 220);
    for (let t = 0; t < 2 - dt / 2; t += dt)
      swim(fish, { x: 550, y: 220 }, dt, 700, 450, 130);
    return fish;
  };
  const a = run(1 / 60),
    b = run(1 / 120);
  expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(5);
  const fish = createSwimmer(350, 220);
  fish.heading = 0;
  fish.direction = 1;
  fish.vx = 100;
  fish.speed = 100;
  const before = { ...fish };
  swim(fish, { x: 150, y: 210 }, 1 / 60, 700, 450, 130);
  expect(fish.direction).toBe(1);
  expect(fish.vx).toBeGreaterThan(0);
  expect(fish.vx).toBeLessThan(before.vx);
  expect(Math.hypot(fish.x - before.x, fish.y - before.y)).toBeLessThan(2);
  for (let i = 0; i < 1000; i++)
    swim(fish, { x: 100, y: 150 }, 1 / 60, 700, 450, 130);
  expect(fish.x).toBeGreaterThanOrEqual(61);
  expect(fish.x).toBeLessThanOrEqual(639);
  expect(
    Math.hypot(mouth(fish, 130).x - fish.x, mouth(fish, 130).y - fish.y),
  ).toBeGreaterThan(12);
});

test("reversals brake before facing changes, with bounded tilt and no backward travel", () => {
  const fish = createSwimmer(350, 220);
  fish.direction = 1;
  fish.vx = 100;
  let turned = false;
  for (let i = 0; i < 240; i++) {
    const direction = fish.direction;
    swim(fish, { x: 100, y: 90 }, 1 / 60, 700, 450, 130);
    expect(Math.abs(fishPose(fish).angle)).toBeLessThanOrEqual(12);
    expect(fish.vx * fish.direction).toBeGreaterThanOrEqual(-0.001);
    if (direction !== fish.direction) {
      turned = true;
      expect(fish.speed).toBeLessThan(5);
    }
  }
  expect(turned).toBe(true);
  expect(fish.x).toBeLessThan(250);
  expect(fish.y).toBeLessThan(160);
});

test("the mouth can reach targets above, below, behind and beside the body", () => {
  for (const target of [{ x: 350, y: 100 }, { x: 350, y: 350 }, { x: 370, y: 220 }, { x: 330, y: 220 }, { x: 100, y: 100 }, { x: 600, y: 350 }]) {
    const fish = createSwimmer(350, 220);
    let nearest = Infinity;
    for (let i = 0; i < 900; i++) {
      swim(fish, target, 1 / 60, 700, 450, 130, 145);
      const point = mouth(fish, 130);
      nearest = Math.min(nearest, Math.hypot(point.x - target.x, point.y - target.y));
    }
    expect(nearest, JSON.stringify(target)).toBeLessThan(24);
  }
});

test("endless still-water catches score, grow, restart and retain personal best", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Start swimming" }).click();
  for (let i = 0; i < 15; i++) {
    await page.locator(".endless-bubble").first().focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("[data-eaten]")).toHaveText(String(i + 1));
  }
  const score = Number(await page.locator("[data-score]").textContent());
  expect(score).toBeGreaterThan(150);
  await expect(page.locator("[data-best]")).toHaveText(String(score));
  const fish = await page.locator(".aquarium-fish").boundingBox(),
    arena = await page.locator(".endless-arena").boundingBox();
  expect(fish!.x).toBeGreaterThanOrEqual(arena!.x - 1);
  expect(fish!.x + fish!.width).toBeLessThanOrEqual(
    arena!.x + arena!.width + 1,
  );
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(page.locator(".endless-arena")).toHaveAttribute(
    "data-phase",
    "paused",
  );
  await page.getByRole("button", { name: "Resume", exact: true }).click();
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await expect(page.locator("[data-score]")).toHaveText("0");
  await expect(page.locator("[data-eaten]")).toHaveText("0");
  await expect(page.locator(".endless-arena")).toHaveAttribute(
    "data-target",
    "",
  );
  await page.getByRole("button", { name: "End session", exact: true }).click();
  await expect(page.locator(".endless-arena")).toHaveAttribute(
    "data-phase",
    "ended",
  );
  await page.reload();
  await expect(page.locator("[data-best]")).toHaveText(String(score));
});

test("moving bubble is consumed only on arrival and pause freezes the aquarium", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Start swimming" }).click();
  // Pick a distant target: a bubble already touching the mouth is a valid immediate catch.
  const target = await page.locator(".endless-arena").evaluate(arena => {
    const fish = arena.querySelector(".aquarium-fish")!.getBoundingClientRect();
    return [...arena.querySelectorAll<HTMLButtonElement>(".endless-bubble")].map(button => {
      const box = button.getBoundingClientRect();
      return { id: button.dataset.bubbleId, distance: Math.hypot(box.x + box.width / 2 - fish.x - fish.width / 2, box.y + box.height / 2 - fish.y - fish.height / 2) };
    }).sort((a,b)=>b.distance-a.distance)[0].id;
  });
  await page.locator(`[data-bubble-id="${target}"]`).click();
  await expect(page.locator("[data-eaten]")).toHaveText("0");
  await expect(page.locator("[data-eaten]")).toHaveText("1", {
    timeout: 15000,
  });
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  const position = await page.locator(".aquarium-fish").getAttribute("style");
  const bubbles = await page
    .locator(".endless-bubble")
    .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("style")));
  await page.waitForTimeout(800);
  expect(await page.locator(".aquarium-fish").getAttribute("style")).toBe(
    position,
  );
  expect(
    await page
      .locator(".endless-bubble")
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("style"))),
  ).toEqual(bubbles);
  await page.setViewportSize({width:390,height:844});
  await expect.poll(async () => {
    const fish = await page.locator(".aquarium-fish").boundingBox(), arena = await page.locator(".endless-arena").boundingBox();
    return fish!.x >= arena!.x - 1 && fish!.x + fish!.width <= arena!.x + arena!.width + 1;
  }).toBe(true);
  await page.getByRole("button", { name: "Resume", exact: true }).click();
  await expect
    .poll(() => page.locator(".aquarium-fish").getAttribute("style"))
    .not.toBe(position);
  await page.getByRole("button", { name: "End session", exact: true }).click();
  await expect(page.locator(".endless-arena")).toHaveAttribute(
    "data-target",
    "",
  );
});

test("spawning is continuous and bounded; offscreen simulation sleeps", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start swimming" }).click();
  const initial = await page
    .locator(".endless-bubble")
    .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("data-bubble-id")));
  await expect
    .poll(
      async () =>
        page
          .locator(".endless-bubble")
          .evaluateAll((nodes) =>
            nodes.map((n) => n.getAttribute("data-bubble-id")),
          ),
      { timeout: 10000 },
    )
    .not.toEqual(initial);
  expect(await page.locator(".endless-bubble").count()).toBeLessThanOrEqual(12);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator(".endless-arena")).toHaveAttribute(
    "data-active",
    "false",
  );
  const position = await page.locator(".aquarium-fish").getAttribute("style");
  await page.waitForTimeout(600);
  expect(await page.locator(".aquarium-fish").getAttribute("style")).toBe(
    position,
  );
});

test("active green indicators, independent cats and unique project illustrations", async ({
  page,
}) => {
  await page.goto("/");
  for (const selector of [
    ".current-role > span",
    '.status-pill[data-active="true"] i',
    '.experience[data-active="true"] .experience-dot',
  ])
    expect(
      await page
        .locator(selector)
        .evaluate((e) => getComputedStyle(e).backgroundColor),
    ).toBe("rgb(79, 143, 112)");
  await expect(page.locator(".project-symbol .world-art")).toHaveCount(4);
  await expect(page.locator(".mascot-float img")).toHaveAttribute(
    "src",
    /empty-bubble/,
  );
  await page.locator(".dive-crew").scrollIntoViewIfNeeded();
  await expect(page.locator(".dive-crew")).toHaveAttribute(
    "data-active",
    "true",
  );
  const delays = await page
    .locator(".crew-cat > img")
    .evaluateAll((nodes) =>
      nodes.map((n) => getComputedStyle(n).animationDelay),
    );
  expect(new Set(delays).size).toBe(3);
  const sources = await page
    .locator(".crew-cat > img")
    .evaluateAll((nodes) => nodes.map((n) => (n as HTMLImageElement).src));
  expect(new Set(sources).size).toBe(3);
});
