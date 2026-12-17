import { test, expect } from "@playwright/test";
import { projects, contact, profile } from "../src/portfolio.js";

test("train ride, stops, case studies, gallery and contact", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const button = (name) =>
    page.getByRole("button", { name, exact: true }).first();
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(profile.name);
  await expect(page.locator("canvas").first()).toBeVisible();
  await button("Ride the train").click();
  await expect(button("Continue journey to About me")).toBeVisible();
  await button("Continue journey to About me").click();
  await expect(page.getByText(profile.bio)).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByText("Kongu Engineering College", { exact: true }),
  ).toBeVisible();
  await button("Experience").click();
  await expect(page.getByText("PunchBiz", { exact: true })).toBeVisible();
  await button("Projects").click();
  await button("Read the case study").click();
  await expect(
    page.getByRole("link", { name: "View on GitHub" }),
  ).toHaveAttribute("href", projects[0].caseStudy.links[0].url);
  await button("Skills").click();
  await button("YOLOv8").click();
  await button("Achievements and Leadership").click();
  await expect(page.getByText("Hacksphere", { exact: true })).toBeVisible();
  await button("Gallery").click();
  await button("Open the gallery").click();
  await page.getByRole("dialog").last().getByRole("img").first().click();
  await button("Next photo").click();
  await expect(page.getByText("2 / 6", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await button("Continue journey to Contact").click();
  await expect(
    page.locator('a[href="mailto:' + contact.email + '"]').first(),
  ).toBeVisible();
  await button("Send by email").click();
  await expect(page.getByText("Please fill this in.").first()).toBeVisible();
  await button("Leave a lantern").click();
  await page
    .getByLabel("Your message", { exact: true })
    .fill("Beautiful train ride");
  await button("Hang my lantern").click();
  await expect(page.getByText(/Your lantern is on the hill/)).toBeVisible();
  expect(errors).toEqual([]);
});
test("mobile landing and express view fit small screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByText("Ride the train")).toBeVisible();
  for (const [width, height] of [
    [390, 844],
    [320, 568],
    [667, 375],
    [768, 1024],
    [1024, 768],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    const bounds = await page
      .locator(".landing-name")
      .evaluate((el) => [el.scrollWidth, el.clientWidth]);
    expect(bounds[0]).toBeLessThanOrEqual(bounds[1] + 1);
    await expect(page.getByText(/Express:/)).toBeInViewport();
  }
  await page.setViewportSize({ width: 360, height: 740 });
  await page.getByText(/Express:/).click();
  await expect(page.getByText("Print")).toBeVisible();
  for (const project of projects)
    await expect(
      page.getByRole("heading", { name: project.name }),
    ).toBeVisible();
  expect(
    await page.locator("h1").evaluate((el) => el.getBoundingClientRect().right),
  ).toBeLessThanOrEqual(360);
  expect(await page.locator("body").innerText()).not.toMatch(/TODO|undefined/);
});
test("WebGL fallback and résumé", async ({ page, request }) => {
  await page.goto("/#nowebgl");
  await expect(page.getByText(/browser can’t show/)).toBeVisible();
  const pdf = await request.get("/resume.pdf");
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
test("invalid lanterns are refused and pending messages stay private", async ({
  request,
}) => {
  const post = (message) =>
    request.post("/api/lanterns", { data: { name: "Tester", message } });
  expect((await post("https://example.com")).status()).toBe(400);
  expect((await post("Nice work")).status()).toBe(201);
  expect(await (await request.get("/api/lanterns")).json()).toEqual({
    lanterns: [],
  });
});

test("driver's seat, loop controls and escape", async ({ page }) => {
  await page.goto("/#/home");
  const button = (name) =>
    page.getByRole("button", { name, exact: true }).first();
  await button("Driver's seat").click({ timeout: 15000 });
  await expect(button("Ride the loop")).toBeVisible();
  await button("Ride the loop").click();
  await expect(button("Stop the loop")).toBeVisible();
  await button("Stop the loop").click();
  await page.keyboard.press("Escape");
  await expect(button("Driver's seat")).toBeVisible();
});
test("postcard prepares a draft and keeps the message editable", async ({
  page,
}) => {
  await page.goto("/#/contact");
  const form = page.locator(".postcard-front");
  await form.getByLabel("Your name").fill("Test");
  await form.getByLabel("Your email").fill("test@example.com");
  await form.getByLabel("Message").fill("Hello from the train");
  await form.getByText("Send by email").click();
  await expect(
    page.getByRole("status").filter({ hasText: "Finish sending" }),
  ).toBeVisible();
  await page.getByText("Edit postcard").click();
  await expect(form.getByLabel("Message")).toHaveValue("Hello from the train");
});
