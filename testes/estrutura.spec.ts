import { expect, test, type Page } from "@playwright/test";
import { paginas } from "./paginas";

/** Os links do cabeçalho ficam na ilha: o botão "Menu, seção atual: ..." abre a lista. */
async function abrirIlha(page: Page) {
	await page.getByRole("button", { name: /^Menu/ }).click();
	// Aberta, a ilha esconde o botão (o painel toma o lugar dele): por isso a classe, e não o papel.
	await expect(page.locator(".ilha__botao")).toHaveAttribute("aria-expanded", "true");
}

for (const pagina of paginas) {
	test(`${pagina} fica fora dos buscadores até a 1.0.0`, async ({ page }) => {
		await page.goto(pagina);
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
	});
}

test("a página inicial lista os quatro cases: dois levam à página, os outros dois viram", async ({
	page,
}) => {
	await page.goto("/");
	const projetos = page.getByRole("region", { name: "Projetos" });
	await expect(projetos.getByRole("listitem")).toHaveCount(4);
	await expect(projetos.getByRole("link", { name: "designDivergente" })).toHaveAttribute(
		"href",
		"/cases/designdivergente",
	);
	await expect(projetos.getByRole("button", { name: /^Ver resumo/ })).toHaveCount(2);
	await projetos.getByRole("link", { name: "Funis interativos" }).click();
	await expect(page).toHaveURL(/\/cases\/funis-interativos$/);
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Funis interativos");
});

test("os artigos abrem em nova aba e avisam o leitor de tela, com o título inteiro", async ({
	page,
}) => {
	await page.goto("/");
	const artigos = page.getByRole("region", { name: "Artigos" });
	await expect(artigos.getByRole("listitem")).toHaveCount(3);
	const links = artigos.getByRole("link");
	await expect(links).toHaveCount(3);
	for (const link of await links.all()) {
		await expect(link).toHaveAttribute("target", "_blank");
		await expect(link).toHaveAccessibleName(/abre em nova aba$/);
	}
	// Os títulos vêm do blog no build, então o teste não fixa textos: confere que nenhum é cortado.
	for (const titulo of await artigos.locator(".entrada__titulo").all()) {
		await expect(titulo).not.toHaveCSS("text-overflow", "ellipsis");
		await expect(titulo).toHaveCSS("-webkit-line-clamp", "none");
	}
});

test("os artigos trazem 2 do blog e, por último, o do Substack", async ({ page }) => {
	await page.goto("/");
	// Vale com a busca no blog e com a lista de reserva. A ordem por data é pedida na consulta.
	const links = page.locator("#artigos .entrada__link");
	for (const posicao of [0, 1]) {
		await expect(links.nth(posicao)).toHaveAttribute(
			"href",
			/^https:\/\/designdivergente\.blog\/.+/,
		);
	}
	await expect(links.last()).toContainText("UX e Dev: Reconectando o Elo Perdido");
});

test("o Resumo cita o designDivergente.blog num link que abre em nova aba", async ({ page }) => {
	await page.goto("/");
	const sobre = page.locator("#sobre");
	await expect(sobre.getByText(/^Sou Senior Product Designer, com mais de 10 anos/)).toBeVisible();
	const link = sobre.getByRole("link", { name: /^designDivergente\.blog/ });
	await expect(link).toHaveAttribute("href", "https://designdivergente.blog/");
	await expect(link).toHaveAttribute("target", "_blank");
	await expect(link).toHaveAccessibleName(/abre em nova aba$/);
});

test("o rodapé traz o convite, o e-mail e a hora local", async ({ page }) => {
	await page.goto("/");
	const rodape = page.getByRole("contentinfo");
	await expect(rodape.getByRole("heading", { name: "Me chama!" })).toBeVisible();
	await expect(rodape.getByRole("link", { name: "taianecc.contato@gmail.com" })).toHaveAttribute(
		"href",
		"mailto:taianecc.contato@gmail.com",
	);
	await expect(rodape.locator("[data-hora-valor]")).toHaveText(/^\d{2}:\d{2}$/);
	await expect(rodape.getByText("Ribeirão Preto / São Paulo, Brasil")).toBeVisible();
	// Todo link externo do rodapé abre em nova aba e avisa o leitor de tela.
	for (const link of await rodape.locator('a[href^="http"]').all()) {
		await expect(link).toHaveAttribute("target", "_blank");
		await expect(link).toHaveAccessibleName(/abre em nova aba$/);
	}
});

test("o botão de copiar o e-mail avisa que copiou e o aviso some depois de 2 segundos", async ({
	page,
	context,
	browserName,
}) => {
	// O WebKit do Playwright não dá permissão de ler a área de transferência: lá só o aviso é testado.
	const leArea = browserName === "chromium";
	if (leArea) await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/");
	const rodape = page.getByRole("contentinfo");
	await rodape.getByRole("button", { name: "Copiar e-mail" }).click();
	const aviso = rodape.locator("[data-copiado]");
	await expect(aviso).toHaveText("Copiado");
	await expect(aviso).toHaveAttribute("aria-live", "polite");
	if (leArea)
		expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
			"taianecc.contato@gmail.com",
		);
	await expect(aviso).toHaveText("", { timeout: 4000 });
});

test("o cabeçalho leva às seções da página inicial e de volta ao início", async ({ page }) => {
	await page.goto("/");
	await abrirIlha(page);
	const navegacao = page.getByRole("navigation", { name: "Principal" });
	const nomes = ["Início", "Projetos", "Artigos", "Sobre", "Skills"];
	const links = navegacao.getByRole("link");
	await expect(links).toHaveCount(nomes.length);
	for (const [i, nome] of nomes.entries()) await expect(links.nth(i)).toHaveAccessibleName(nome);
	// Cada item é um link de verdade (funciona sem JavaScript): aponta para a seção.
	for (const [i, id] of ["inicio", "projetos", "artigos", "sobre", "skills"].entries()) {
		await expect(links.nth(i)).toHaveAttribute("href", new RegExp(`#${id}$`));
	}
	// Com JavaScript, o clique mostra o detalhe; "Ir para a seção" leva até lá.
	await links.nth(3).click();
	await navegacao.getByRole("link", { name: /^Ir para a seção/ }).click();
	await expect(page).toHaveURL(/\/#sobre$/);
	// A ilha fecha depois da escolha e passa a mostrar a seção escolhida.
	const menu = page.locator(".ilha__botao");
	await expect(menu).toHaveAttribute("aria-expanded", "false");
	await expect(menu).toHaveAccessibleName("Menu, seção atual: Sobre");
	await page.goto("/cases/funis-interativos");
	await page.getByRole("banner").getByRole("link", { name: "Taiane Cris Campos" }).click();
	await expect(page).toHaveURL(/\/$/);
});

test("pelo teclado, a ilha leva o foco à seção atual, anda com as setas e fecha com Esc", async ({
	page,
}) => {
	await page.goto("/");
	const menu = page.locator(".ilha__botao");
	const links = page.locator("#ilha-painel .ilha__link");
	await menu.focus();
	await page.keyboard.press("Enter");
	await expect(menu).toHaveAttribute("aria-expanded", "true");
	await expect(links.first()).toBeFocused();
	await page.keyboard.press("ArrowDown");
	await expect(links.nth(1)).toBeFocused();
	await page.keyboard.press("ArrowUp");
	await page.keyboard.press("ArrowUp");
	await expect(links.last()).toBeFocused();
	await page.keyboard.press("Escape");
	await expect(menu).toHaveAttribute("aria-expanded", "false");
	await expect(menu).toBeFocused();
	await expect(links.first()).toBeHidden();
});

test("o botão Fechar da ilha fecha o painel e devolve o foco", async ({ page }) => {
	await page.goto("/");
	const menu = page.locator(".ilha__botao");
	await menu.focus();
	await page.keyboard.press("Enter");
	await page.getByRole("button", { name: "Fechar" }).click();
	await expect(menu).toHaveAttribute("aria-expanded", "false");
	await expect(menu).toBeFocused();
});

test("no case, o cabeçalho leva a cada seção do texto", async ({ page }) => {
	await page.goto("/cases/funis-interativos");
	await abrirIlha(page);
	const links = page.locator("#ilha-painel .ilha__link");
	// Visão geral e as seis seções do case, cada uma um link para o seu trecho.
	await expect(links).toHaveCount(7);
	for (const link of await links.all()) {
		const alvo = (await link.getAttribute("href")) ?? "";
		await expect(page.locator(alvo.replace(/^.*#/, "#"))).toHaveCount(1);
	}
});

test("o case mostra ano, cliente e tempo de leitura no topo, e a Visão geral no texto", async ({
	page,
}) => {
	await page.goto("/cases/funis-interativos");
	const topo = page.locator("main header");
	await expect(topo.getByText("2025", { exact: true })).toHaveCount(1);
	await expect(topo.getByText("Inlead", { exact: true })).toHaveCount(1);
	await expect(topo.getByText(/^\d+ minutos? de leitura$/)).toHaveCount(1);
	// Resultados e os três textos ficam no tópico Visão geral, dentro do texto do case.
	const visaoGeral = page.locator(".case-secao", {
		has: page.getByRole("heading", { level: 2, name: "Visão geral" }),
	});
	await expect(
		visaoGeral.getByRole("list", { name: "Resultados" }).getByRole("listitem"),
	).toHaveCount(3);
	for (const rotulo of ["Minha atuação", "Desafio", "Solução"]) {
		await expect(visaoGeral.getByText(rotulo, { exact: true })).toHaveCount(1);
	}
});

test("os cases sob sigilo ficam sem página nesta versão", async ({ page }) => {
	for (const rota of ["/cases/azul-gpt", "/cases/operacao-logistica"]) {
		const resposta = await page.request.get(rota);
		expect(resposta.status()).toBe(404);
	}
	await page.goto("/cases/funis-interativos");
	await expect(page.getByText("Case sob sigilo", { exact: true })).toHaveCount(0);
});

test("o cartão vira com clique, mostra o verso e desvira com Voltar", async ({ page }) => {
	await page.goto("/");
	const botao = page.getByRole("button", { name: "Ver resumo de Azul GPT" });
	const verso = page.getByRole("group", { name: "Resumo de Azul GPT" });
	// De costas, o verso fica inerte: fora do foco e do leitor de tela.
	await expect(verso).toHaveAttribute("inert", "");
	await botao.click();
	await expect(botao).toHaveAttribute("aria-expanded", "true");
	await expect(verso).not.toHaveAttribute("inert");
	await expect(verso).toBeFocused();
	await expect(verso.getByText(/^Assistente interno de IA/)).toBeVisible();
	await expect(verso.getByText("Minha atuação", { exact: true })).toBeVisible();
	await expect(verso.getByText(/Case em construção/)).toHaveCount(0);
	const linkedin = verso.getByRole("link", { name: /^Me chama no LinkedIn/ });
	await expect(linkedin).toHaveAttribute("target", "_blank");
	await verso.getByRole("button", { name: "Voltar" }).click();
	await expect(botao).toHaveAttribute("aria-expanded", "false");
	await expect(botao).toBeFocused();
});

for (const largura of [375, 1024, 1200, 1440]) {
	test(`em ${largura} px, os cartões de Projetos não deixam buraco, não têm ilustração e marcam os confidenciais`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: largura, height: 900 });
		await page.goto("/");
		const cartoes = page.locator("#projetos .projeto");
		const caixas = await cartoes.evaluateAll((lis) =>
			lis.map((li) => {
				const r = li.getBoundingClientRect();
				return {
					x: Math.round(r.left),
					y: Math.round(r.top),
					w: Math.round(r.width),
					h: Math.round(r.height),
				};
			}),
		);
		// designDivergente e Funis têm imagem; os dois confidenciais são tipográficos.
		await expect(page.locator("#projetos .projeto__imagem")).toHaveCount(2);
		await expect(page.locator("#projetos .ilustracao__fundo")).toHaveCount(0);
		// Etiqueta "Confidencial" nos cases sob sigilo; o emoji não é lido.
		const etiquetas = page.locator("#projetos .projeto__etiqueta");
		await expect(etiquetas).toHaveCount(2);
		for (const etiqueta of await etiquetas.all()) {
			await expect(etiqueta).toContainText("Confidencial");
			await expect(etiqueta.locator('[aria-hidden="true"]')).toHaveText("🤫");
		}
		// Símbolo da marca nos dois cartões confidenciais, só de enfeite.
		await expect(page.locator("#projetos .projeto__simbolo svg")).toHaveCount(4);
		expect(caixas).toHaveLength(4);
		const [primeiro, ...outros] = caixas;
		if (largura >= 1200) {
			// Três colunas, sem buraco: os dois cartões com página em pé, lado a lado, com a
			// mesma altura; os dois que viram empilhados na terceira coluna, somando essa altura.
			const [designDivergente, funis, azul, luft] = caixas;
			expect(funis.y).toBe(designDivergente.y);
			expect(funis.h).toBe(designDivergente.h);
			expect(new Set(caixas.map((c) => c.w)).size).toBe(1);
			expect(azul.x).toBeGreaterThan(funis.x);
			expect(luft.x).toBe(azul.x);
			expect(azul.y).toBe(designDivergente.y);
			expect(Math.abs(luft.h - azul.h)).toBeLessThanOrEqual(1);
			expect(
				Math.abs(luft.y + luft.h - (designDivergente.y + designDivergente.h)),
			).toBeLessThanOrEqual(1);
		} else if (largura >= 768) {
			// Todos iguais, um embaixo do outro: mesma posição, largura e altura.
			for (const c of outros) {
				expect(c.x).toBe(primeiro.x);
				expect(c.w).toBe(primeiro.w);
				expect(c.h).toBe(primeiro.h);
			}
		} else {
			expect(new Set(caixas.map((c) => c.x)).size).toBe(1);
		}
	});
}

test("em 1440 px, a frente não rola; o verso que não cabe rola dentro do cartão, sem barra, e o Voltar fica à vista", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/");
	// A frente cabe inteira: não rola.
	for (const frente of await page.locator("#projetos .projeto__frente").all()) {
		expect(await frente.evaluate((f) => f.scrollHeight - f.clientHeight)).toBeLessThanOrEqual(1);
	}
	await page.getByRole("button", { name: "Ver resumo de Azul GPT" }).click();
	const verso = page.getByRole("group", { name: "Resumo de Azul GPT" });
	const medidas = await verso.evaluate((v) => ({
		sobra: v.scrollHeight - v.clientHeight,
		barra: getComputedStyle(v).scrollbarWidth,
	}));
	expect(medidas.sobra).toBeGreaterThan(0);
	expect(medidas.barra).toBe("none");
	await verso.evaluate((v) => v.scrollTo(0, v.scrollHeight));
	await expect(verso.getByRole("button", { name: "Voltar" })).toBeInViewport();
	await verso.evaluate((v) => v.scrollTo(0, 0));
	await expect(verso.getByRole("button", { name: "Voltar" })).toBeInViewport();
});

test("o cartão vira com o teclado e desvira com Esc", async ({ page }) => {
	await page.goto("/");
	const botao = page.getByRole("button", { name: "Ver resumo de Operação logística" });
	await botao.focus();
	await page.keyboard.press("Enter");
	const verso = page.getByRole("group", { name: "Resumo de Operação logística" });
	await expect(verso).toBeFocused();
	await page.keyboard.press("Escape");
	await expect(botao).toHaveAttribute("aria-expanded", "false");
	await expect(botao).toBeFocused();
	await page.keyboard.press("Space");
	await expect(botao).toHaveAttribute("aria-expanded", "true");
});

test("o Sobre traz o currículo em PDF e o LinkedIn, os dois em nova aba", async ({ page }) => {
	await page.goto("/");
	const sobre = page.getByRole("region", { name: "Sobre" });
	for (const titulo of ["Resumo", "Experiência profissional", "Formação acadêmica"]) {
		await expect(sobre.getByRole("heading", { name: titulo, exact: true })).toHaveCount(1);
	}
	// Currículo em PDF fora do ar: visível, mas desativado (sem href, sem seta).
	const curriculo = sobre.getByRole("link", { name: "Currículo em PDF" });
	await expect(curriculo).toHaveAttribute("aria-disabled", "true");
	await expect(curriculo).not.toHaveAttribute("href");
	await expect(sobre.getByRole("link", { name: /^Mais informações no LinkedIn/ })).toHaveAttribute(
		"target",
		"_blank",
	);
});

test("as pílulas de Skills trazem só hard e soft skills, em duas colunas", async ({ page }) => {
	await page.goto("/");
	const skills = page.getByRole("region", { name: "Skills" });
	await expect(skills.getByRole("heading", { name: "Hard skills" })).toBeVisible();
	await expect(skills.getByRole("heading", { name: "Soft skills" })).toBeVisible();
	await expect(skills.getByRole("heading", { level: 3 })).toHaveCount(2);
	// As ferramentas ficam na faixa, não nas pílulas.
	await expect(skills.locator(".skills__pilula", { hasText: "Figma" })).toHaveCount(0);
});

test("no Sobre, as três colunas vão de margem a margem, com vãos iguais de 80 a 120 px", async ({
	page,
}) => {
	for (const largura of [1200, 1440]) {
		await page.setViewportSize({ width: largura, height: 900 });
		await page.goto("/");
		const caixa = (seletor: string) =>
			page.locator(seletor).evaluate((el) => {
				const r = el.getBoundingClientRect();
				return { inicio: r.left, fim: r.right, topo: r.top };
			});
		const resumo = await caixa(".sobre__coluna:first-child");
		const experiencia = await caixa(".sobre__coluna--experiencia");
		const formacao = await caixa(".sobre__coluna--formacao");
		expect(Math.abs(resumo.fim - resumo.inicio - (formacao.fim - formacao.inicio))).toBeLessThan(1);
		const vao = experiencia.inicio - resumo.fim;
		expect(Math.abs(vao - (formacao.inicio - experiencia.fim))).toBeLessThan(1);
		expect(vao).toBeGreaterThanOrEqual(80);
		expect(vao).toBeLessThanOrEqual(120);
		// Da margem esquerda à direita: a Formação termina onde termina o rótulo da seção.
		const secao = await caixa("#sobre-titulo");
		const margemDireita = await page
			.locator("#sobre")
			.evaluate(
				(el) => el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).paddingRight),
			);
		expect(Math.abs(resumo.inicio - secao.inicio)).toBeLessThan(1);
		expect(Math.abs(formacao.fim - margemDireita)).toBeLessThan(1);
		// Os dois links na mesma linha.
		const curriculo = await caixa(".sobre__link--curriculo");
		const linkedin = await caixa(".sobre__link--linkedin");
		expect(Math.abs(curriculo.topo - linkedin.topo)).toBeLessThan(1);
	}
});

test("a faixa de Ferramentas fica dentro de Skills, sem título, e para com o foco", async ({
	page,
}) => {
	await page.goto("/");
	const skills = page.getByRole("region", { name: "Skills" });
	const faixa = skills.getByRole("group", { name: "Ferramentas" });
	await expect(page.getByRole("heading", { name: "Ferramentas" })).toHaveCount(0);
	await expect(page.locator("#ferramentas")).toHaveCount(0);
	const itens = faixa.getByRole("listitem");
	await expect(itens.first()).toHaveText("Figma");
	expect(await itens.count()).toBeGreaterThan(10);
	// Logos só de enfeite: o leitor de tela lê o nome.
	for (const logo of await faixa.locator("svg").all()) {
		await expect(logo).toHaveAttribute("aria-hidden", "true");
	}
	// Ida de 15 a 20 s, só com transform, e para com o foco na faixa.
	const lista = faixa.locator(".ferramentas__lista");
	await expect(lista).toHaveCSS("animation-duration", "18s");
	await expect(lista).toHaveCSS("animation-name", "ferramentas-vai-e-volta");
	await faixa.focus();
	await expect(lista).toHaveCSS("animation-play-state", "paused");
});

test("no desktop, o sumário do case empilha as seções lidas e marca a atual", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/cases/funis-interativos");
	const sumario = page.getByRole("navigation", { name: "Sumário do case" });
	await expect(sumario).toBeVisible();
	await expect(sumario.locator('[aria-current="location"]')).toHaveAccessibleName("Visão geral");
	// No fim do texto: as seis primeiras (Visão geral e cinco tópicos) ficam pequenas.
	await page
		.locator(".case-secao")
		.last()
		.evaluate((s) => s.scrollIntoView());
	await expect(sumario.locator('[aria-current="location"]')).toHaveAccessibleName("Aprendizados");
	await expect(sumario.locator('[data-estado="lida"]')).toHaveCount(6);
	// Um item pequeno leva de volta à seção.
	await sumario.getByRole("link", { name: "Problema" }).click();
	await expect(sumario.locator('[aria-current="location"]')).toHaveAccessibleName("Problema");
	await expect(sumario.locator('[data-estado="proxima"]')).toHaveCount(4);
});

test("no celular, o case não tem sumário fixo e não repete o convite do rodapé", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 800 });
	await page.goto("/cases/funis-interativos");
	await expect(page.getByRole("navigation", { name: "Sumário do case" })).toBeHidden();
	await expect(page.getByRole("heading", { level: 2, name: "Contexto" })).toBeVisible();
	await expect(page.getByText("Quer saber mais detalhes?")).toHaveCount(0);
});

for (const largura of [375, 1440]) {
	test(`em ${largura} px, a ilha do case acompanha a seção atual, até as curtas`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: largura, height: 800 });
		await page.goto("/cases/funis-interativos");
		const botao = page.locator(".ilha__botao");
		for (const nome of ["Contexto", "Solução", "Aprendizados", "Contexto"]) {
			await page
				.locator(".case-secao", { has: page.getByRole("heading", { level: 2, name: nome }) })
				.evaluate((s) => scrollTo(0, s.getBoundingClientRect().top + scrollY - 200));
			await expect(botao).toHaveAccessibleName(`Menu, seção atual: ${nome}`);
		}
	});
}

for (const pagina of ["/", "/cases/funis-interativos"]) {
	test(`em ${pagina}, o botão Voltar ao topo aparece depois de uma tela e leva o foco ao início`, async ({
		page,
	}) => {
		await page.goto(pagina);
		const botao = page.locator("[data-topo]");
		// No topo, escondido e fora do Tab.
		await expect(botao).toHaveAttribute("inert", "");
		await page.evaluate(() => scrollTo(0, innerHeight * 1.5));
		const visivel = page.getByRole("button", { name: "Voltar ao topo" });
		await expect(visivel).toBeVisible();
		await expect(visivel).toHaveCSS("width", "44px");
		// Centralizado embaixo, longe da hora do rodapé.
		const caixa = await visivel.boundingBox();
		const largura = page.viewportSize()?.width ?? 0;
		expect(Math.abs((caixa?.x ?? 0) + 22 - largura / 2)).toBeLessThan(2);
		await visivel.click();
		await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
		await page.keyboard.press("Tab");
		await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
	});
}

test("cada pílula de Skills tem uma skill só, sem 'e' e sem parênteses", async ({ page }) => {
	await page.goto("/");
	const pilulas = page.locator("#skills .skills__pilula");
	const textos = await pilulas.allTextContents();
	expect(textos.length).toBe(34);
	expect(textos[0]).toBe("Product Design");
	for (const texto of textos) {
		expect(texto).not.toMatch(/\se\s|[()]/);
	}
});
