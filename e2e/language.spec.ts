import { expect, test } from "@playwright/test";

test.describe("primeira visita", () => {
  test.describe("navegador em francês", () => {
    test.use({ locale: "fr-FR" });

    test("abre em inglês", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(
        page.getByText("Front-end Developer", { exact: true }),
      ).toBeVisible();
      await expect(page).toHaveTitle("Bianca Shiromoto · Front-end Developer");
    });
  });

  for (const locale of ["pt-BR", "pt-PT"]) {
    test.describe(`navegador em ${locale}`, () => {
      test.use({ locale });

      test("abre em português", async ({ page }) => {
        await page.goto("/");
        await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
        await expect(
          page.getByText("Desenvolvedora Front-end", { exact: true }),
        ).toBeVisible();
        await expect(page).toHaveTitle(
          "Bianca Shiromoto · Desenvolvedora Front-end",
        );
      });
    });
  }
});

test.describe("escolha manual", () => {
  test.use({ locale: "en-US" });

  test("troca sem recarregar, em menos de 1s, e vale depois de recarregar", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByText("Front-end Developer", { exact: true }),
    ).toBeVisible();
    await page.evaluate(() => {
      (window as unknown as { marker: boolean }).marker = true;
    });

    const started = Date.now();
    await page.getByRole("button", { name: "Português", exact: true }).click();
    await expect(
      page.getByText("Desenvolvedora Front-end", { exact: true }),
    ).toBeVisible();
    expect(Date.now() - started).toBeLessThan(1000);

    // Sem recarregar: a marca colocada na janela continua lá.
    expect(
      await page.evaluate(
        () => (window as unknown as { marker?: boolean }).marker,
      ),
    ).toBe(true);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page).toHaveTitle(
      "Bianca Shiromoto · Desenvolvedora Front-end",
    );

    await page.reload();
    await expect(
      page.getByText("Desenvolvedora Front-end", { exact: true }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  });

  test("não muda a posição de rolagem", async ({ page }, info) => {
    test.skip(
      info.project.name !== "mobile",
      "só o celular tem rolagem nesta feature",
    );
    await page.goto("/");
    // Rola até a segunda tela, onde o seletor fica preso e visível (o snap da
    // rolagem tira a página de posições intermediárias).
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await expect(page.getByRole("banner")).toHaveAttribute(
      "data-pinned",
      "true",
    );
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(0);
    // Clique nas coordenadas do botão: o .click() do Playwright rola até o elemento
    // antes de clicar e, com a faixa presa (sticky), mudaria a rolagem por conta própria.
    const box = await page
      .getByRole("button", { name: "English", exact: true })
      .boundingBox();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await expect(
      page.getByText("Front-end Developer", { exact: true }),
    ).toBeAttached();
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
  });

  test("funciona sem erro com o armazenamento bloqueado", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.addInitScript(() => {
      Storage.prototype.getItem = () => {
        throw new Error("bloqueado");
      };
      Storage.prototype.setItem = () => {
        throw new Error("bloqueado");
      };
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Português", exact: true }).click();
    await expect(
      page.getByText("Desenvolvedora Front-end", { exact: true }),
    ).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe("seletor preso no topo", () => {
  test.use({ locale: "pt-BR" });

  test("fica visível depois da primeira tela e não cobre o foco", async ({
    page,
  }, info) => {
    test.skip(
      info.project.name !== "mobile",
      "só o celular tem uma segunda tela nesta feature",
    );
    await page.goto("/");
    const banner = page.getByRole("banner");
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await expect(banner).toHaveAttribute("data-pinned", "true");
    const bannerBox = await banner.boundingBox();
    expect(bannerBox?.y).toBe(0);
    await expect(
      page.getByRole("button", { name: "Português", exact: true }),
    ).toBeInViewport();

    // Um elemento que recebe foco acima da área visível não fica escondido sob a faixa.
    const next = page.getByRole("button", { name: "Ir para Sobre mim" });
    await next.focus();
    // A rolagem até o foco é suave; espera a posição estabilizar.
    await expect
      .poll(async () => (await next.boundingBox())?.y ?? -1)
      .toBeGreaterThanOrEqual((bannerBox?.height ?? 0) - 1);

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(banner).toHaveAttribute("data-pinned", "false");
  });
});
