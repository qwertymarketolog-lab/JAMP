import { expect, test } from "@playwright/test";

async function login(page: import("@playwright/test").Page) {
  await page.route("**/v1/stats", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({
      total_checks: 0,
      hallucinations_caught: 0,
      inconclusive: 0,
      status_counts: { CLEAN: 0, SUSPICIOUS: 0, HALLUCINATION_CAUGHT: 0, INCONCLUSIVE: 0, INTEGRITY_VIOLATED: 0 },
      time_window: "all_time",
      denominator: "e2e fixture",
    }),
  }));
  await page.goto("/dashboard/login");
  await page.locator('input[name="api_key"]').fill("e2e-test-key");
  await page.getByRole("button", { name: "Войти" }).click();
}

test("JAMP INVEST renders an explicitly non-live asset dossier and ten unassessed PQ dimensions", async ({ page }) => {
  await login(page);
  await page.getByRole("button", { name: "JAMP INVEST" }).click();

  await expect(page.getByRole("heading", { name: "Инвестиционный терминал" })).toBeVisible();
  await expect(page.getByText("DEMO DATA — NOT LIVE")).toBeVisible();
  await expect(page.getByText("Bitcoin", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("ILLUSTRATIVE · NOT OFFICIAL MEDIA")).toBeVisible();
  await expect(page.getByText("UNKNOWN", { exact: true }).first()).toBeVisible();

  await page.getByRole("button", { name: /Ethereum ETH/ }).click();
  await expect(page.getByRole("heading", { name: "Ethereum" })).toBeVisible();

  await page.getByRole("tab", { name: "Post-Quantum" }).click();
  await expect(page.getByRole("heading", { name: "Post-Quantum Readiness" })).toBeVisible();
  await expect(page.getByText("Cryptographic inventory")).toBeVisible();
  await expect(page.getByText("Governance and rollout")).toBeVisible();
  await expect(page.getByText("NOT_ASSESSED").first()).toBeVisible();
  await expect(page.getByText(/Общий процент готовности не рассчитывается/)).toBeVisible();
});

test("JAMP INVEST remains usable at a narrow mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await login(page);
  await page.getByRole("button", { name: "JAMP INVEST" }).click();

  await expect(page.getByRole("heading", { name: "Инвестиционный терминал" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Поиск актива" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Bitcoin BTC/ })).toBeVisible();
});
