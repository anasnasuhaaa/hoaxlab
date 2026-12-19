import { test, expect, type Page } from "@playwright/test";

function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}
async function start(page: Page) {
  await page.goto("/");
  await page.waitForFunction(() => localStorage.getItem("hoaxlab.session"));
}
test("playback, rewind, switching and pause on refresh", async ({ page }) => {
  await start(page);
  await page.clock.install();
  const moment = page.locator(".moment");
  await button(page, "Putar").click();
  await expect(moment).toContainText("08.00");
  await page.clock.fastForward(1450);
  await expect(moment).toContainText("08.30");
  await button(page, "Jeda").click();
  await page.clock.fastForward(4000);
  await expect(moment).toContainText("08.30");
  await button(page, "Putar").click();
  await button(page, "Ulangi Simulasi").click();
  await button(page, "Putar").click();
  await page.clock.fastForward(1450);
  await expect(moment).toContainText("08.30");
  await page.reload();
  await expect(moment).toContainText("08.30");
  await expect(button(page, "Putar")).toBeVisible();
  await button(page, "Putar").click();
  await page.locator(".choices button").nth(1).click();
  await page.clock.fastForward(4000);
  await expect(moment).toContainText("08.00");
  await expect(page.locator(".vertex.blocked")).toHaveCount(6);
  await page.locator(".choices button").nth(2).click();
  await expect(page.locator(".vertex.blocked")).toHaveCount(14);
  await expect(page.locator(".impact")).toContainText("45,16%");
  await page.getByRole("slider", { name: "Percabangan (b)" }).press("End");
  await expect(page.locator(".vertex")).toHaveCount(341);
  await expect(page.locator(".stopped.vertex")).toHaveCount(0);
  await button(page, "Reset ke Model Awal").click();
  await expect(page.locator(".vertex")).toHaveCount(31);
});
test("expanded tree places reset, play/pause and speed beside zoom", async ({
  page,
}) => {
  await start(page);
  await page.clock.install();
  await button(page, "Perluas pohon").click();
  const playback = page.locator(".playback");
  const speed = playback.getByRole("combobox", { name: "Kecepatan animasi" });
  const moment = page.locator(".moment");
  await expect(playback.getByRole("button")).toHaveCount(2);
  await expect(playback.getByRole("slider")).toHaveCount(0);
  for (const viewport of [
    { width: 1280, height: 720 },
    { width: 640, height: 360 },
    { width: 360, height: 800 },
  ]) {
    await page.setViewportSize(viewport);
    const zoom = button(page, "Perkecil");
    await expect(page.locator(".tools .playback")).toBeInViewport({ ratio: 1 });
    await expect(button(page, "Tutup layar penuh")).toBeInViewport({ ratio: 1 });
    const speedBox = await speed.boundingBox();
    const zoomBox = await zoom.boundingBox();
    expect(speedBox!.y).toBeCloseTo(zoomBox!.y, 0);
    expect(speedBox!.x + speedBox!.width).toBeLessThan(zoomBox!.x);
  }
  await speed.selectOption("2");
  await button(page, "Putar").click();
  await page.clock.fastForward(750);
  await expect(moment).toContainText("08.30");
  await button(page, "Jeda").click();
  await page.clock.fastForward(1000);
  await expect(moment).toContainText("08.30");
  await button(page, "Ulangi Simulasi").click();
  await expect(moment).toContainText("08.00");
  await button(page, "Tutup layar penuh").click();
  await expect(page.locator(".tools .playback")).toHaveCount(0);
  await expect(speed).toHaveValue("2");
  await expect(button(page, "Generasi berikutnya")).toBeVisible();
});
test("custom intervention, traversal, sensitivity, validation", async ({
  page,
}) => {
  await start(page);
  await page.locator(".vertex").nth(4).click();
  await button(page, "Hentikan Penerusan").click();
  await expect(page.locator(".custom")).toContainText("P05");
  await button(page, "BFS & DFS").click();
  await button(page, "Langkah berikutnya").click();
  await expect(page.locator(".sequence").first()).toHaveText("P02 → P03");
  await button(page, "DFS").click();
  await button(page, "Langkah berikutnya").click();
  await button(page, "Langkah berikutnya").click();
  await expect(page.locator(".sequence").first()).toHaveText("P04 → P05 → P03");
  await page.reload();
  await expect(page.locator(".moment")).toContainText("DFS · 2 / 25");
  await button(page, "Uji Sensitivitas").click();
  await page.locator(".bars button").last().click();
  await expect(page.locator(".study")).toContainText("11 kali lipat");
  await button(page, "Validasi").click();
  await expect(page.locator("tbody tr").last().locator("td")).toHaveText([
    "31",
    "25",
    "17",
    "25",
  ]);
  await button(page, "Penyebaran").click();
  await button(page, "Cabut Intervensi").click();
  await expect(page.locator(".vertex.blocked")).toHaveCount(0);
});
test("presentation controls and progress isolation", async ({ page }) => {
  await start(page);
  await button(page, "Mode Presentasi").click();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".moment")).toContainText("08.30");
  for (let i = 1; i <= 5; i++) {
    await button(page, "Tahap berikutnya").click();
    await expect(page.locator(".stage")).toContainText("Tahap " + (i + 1));
    if (i === 2) await expect(page.locator(".impact")).toContainText("45,16%");
    if (i === 3) await button(page, "DFS").click();
  }
  await page.keyboard.press("Escape");
  await expect(page.locator(".moment")).toContainText("10.00");
});
test("mobile routes, invalid storage and full size poster", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.addInitScript(() =>
    localStorage.setItem("hoaxlab.session", "broken"),
  );
  await page.goto("/");
  await expect(page.locator(".vertex")).toHaveCount(31);
  await expect
    .poll(() => page.evaluate(() => document.body.scrollWidth))
    .toBe(360);
  await page.getByRole("link", { name: "Tentang Proyek" }).click();
  await expect(page).toHaveURL(/about$/);
  const image = page.locator("figure img").first();
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
    .toBe(4210);
  await page.locator(".preview").click();
  await button(page, "Perbesar").click();
  await expect(page.getByRole("dialog")).toContainText("2×");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.body.scrollWidth))
    .toBe(360);
});
