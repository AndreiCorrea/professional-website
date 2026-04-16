import { expect, test } from "@playwright/test";

test("homepage loads and exposes major sections", async ({ page }) => {
  const consoleErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: /building the systems behind serious operations/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "About" })).toBeVisible();
  await expect(page.getByText("Career Journey")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /the combination that makes me effective/i }),
  ).toBeVisible();

  expect(consoleErrors).toEqual([]);
});

test("desktop and mobile preserve key contact and external links", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByText("andreicorrealemos@gmail.com")).toBeVisible();

  const githubLink = page.getByRole("link", { name: /view github/i });
  await expect(githubLink).toHaveAttribute(
    "href",
    "https://github.com/AndreiCorrea",
  );

  await page.getByRole("link", { name: "Contact" }).click();
  await expect(
    page.getByRole("heading", {
      name: /ready to contribute to products that need reliability/i,
    }),
  ).toBeVisible();
});
