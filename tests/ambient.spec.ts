import { test, expect } from "@playwright/test";

test("ambient fish cross opposite edges in separate lanes without rotating or clustering", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".fish-school, .water-creature, .bed-creature")).toHaveCount(0);
  await expect(page.locator(".habitat-swimmer")).toHaveCount(6);
  const lanes = await page.locator(".habitat-swimmer").evaluateAll(nodes => nodes.map(node => {
    const box = node.getBoundingClientRect();
    return { y: box.y, height: box.height, direction: (node as HTMLElement).dataset.direction };
  }));
  expect(new Set(lanes.map(lane => lane.direction)).size).toBe(2);
  for (let i = 1; i < lanes.length; i++) expect(lanes[i].y - lanes[i - 1].y).toBeGreaterThan(lanes[i - 1].height);
  for (const direction of ["left", "right"]) {
    const lane = page.locator(`.habitat-swimmer[data-direction="${direction}"]`).first();
    await lane.scrollIntoViewIfNeeded();
    await expect(lane).toHaveAttribute("data-active", "true");
    const positions = await lane.locator(".free-swimmer").evaluate(async node => {
      const animation = node.getAnimations()[0];
      animation.pause();
      animation.effect!.updateTiming({ delay: 0 });
      const duration = Number(animation.effect!.getTiming().duration);
      const positions = [];
      for (const fraction of [0.001, 0.5, 0.999]) {
        animation.currentTime = duration * fraction;
        await new Promise(requestAnimationFrame);
        const box = node.getBoundingClientRect();
        positions.push({ x: box.x, right: box.right });
      }
      return positions;
    });
    const [start, middle, end] = positions;
    if (direction === "left") {
      expect(start.x).toBeGreaterThan(page.viewportSize()!.width);
      expect(end.right).toBeLessThan(0);
    } else {
      expect(start.right).toBeLessThan(0);
      expect(end.x).toBeGreaterThan(page.viewportSize()!.width);
    }
    expect(middle.x).toBeGreaterThan(0);
    expect(middle.x).toBeLessThan(page.viewportSize()!.width);
  }
});

test("reduced motion stops ambient travel", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator(".underwater-environment").evaluate(node => node.getAnimations({ subtree: true }).filter(animation => animation.playState === "running").length)).toBe(0);
  expect(await page.locator(".site-header").evaluate(node => node.getAnimations({ subtree: true }).filter(animation => animation.playState === "running").length)).toBe(0);
});

test("water navigation animates without moving links and still waters stops it", async ({ page }, testInfo) => {
  await page.goto("/");
  const surface = page.locator(".nav-water");
  await expect(page.locator(".ocean-site")).toHaveAttribute("data-motion", "on");
  expect(await surface.evaluate(node => node.getAnimations({subtree:true}).filter(a => a.playState === "running").length)).toBeGreaterThan(2);
  const brand = page.locator(".wordmark");
  const before = await brand.boundingBox();
  const flow = await page.locator(".nav-current-one").evaluate(node => getComputedStyle(node).transform);
  await page.waitForTimeout(350);
  const after = await brand.boundingBox();
  expect(Math.abs(before!.x - after!.x) + Math.abs(before!.y - after!.y)).toBeLessThan(1);
  expect(await page.locator(".nav-current-one").evaluate(node => getComputedStyle(node).transform)).not.toBe(flow);
  if (testInfo.project.name !== "mobile") {
    await page.mouse.move(200, 45);
    await expect.poll(() => page.locator(".site-header").evaluate(node => node.style.getPropertyValue("--water-x"))).not.toBe("");
  }
  await page.getByRole("button", {name:"Disable decorative animations"}).click();
  expect(await surface.evaluate(node => node.getAnimations({subtree:true}).filter(a => a.playState === "running").length)).toBe(0);
});
