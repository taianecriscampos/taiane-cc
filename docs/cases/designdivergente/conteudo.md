# designDivergente

**Subtítulo:** Um blog desenhado como ferramenta de design. Projetado, arquitetado e construído com IA, sem Figma.

## Ficha

| Campo   | Conteúdo                                                                                                 |
| ------- | -------------------------------------------------------------------------------------------------------- |
| Empresa | designDivergente (projeto autoral)                                                                       |
| Ano     | 2026 · 6 semanas (21/10 a 01/12)                                                                         |
| Papel   | Product Designer de ponta a ponta (estratégia, UX/UI, design system, front-end, hospedagem e publicação) |
| Leitura | 7 minutos de leitura                                                                                     |
| Link    | https://designdivergente.blog                                                                            |

**Tags:** Arquitetura da Informação, Arquitetura de Software, Design de Interface, Design de Interação, Design System, Front-end, AI-first

## Texto de abertura

O designDivergente é o meu blog sobre design de produto, tecnologia e inteligência artificial, escrito para pessoas interessadas em design e tecnologia. Fiz tudo: estratégia, conteúdo, arquitetura da informação, interface, interação, design system, front-end, hospedagem e publicação. Foi o meu primeiro projeto feito inteiro no Claude Code, sem passar pelo Figma. Para o redesign, criei dentro do Claude Code um ambiente de design separado do ambiente de desenvolvimento, e a versão 6.0.0 foi implementada em dois dias a partir dele.

> **Mídia 01 · imagem**  
> Arquivo: `midia/imagens/01-capa-notebook.jpg`  
> Texto alternativo: O blog designDivergente na home, em um notebook

## 01 · Visão geral

- **91 → 99** no PageSpeed do post, no celular. O LCP caiu de 3,5s para 2,0s.
- **100** em acessibilidade, práticas recomendadas e SEO no PageSpeed, no celular.
- **2 dias** para implementar o redesign a partir do ambiente de design.
- **R$ 0/mês** de hospedagem. Só o domínio é pago.

**Minha atuação.** Produto, arquitetura da informação, design de interface e de interação, design system, front-end, hospedagem e publicação. Usei o Claude para diagnóstico e planejamento e o Claude Code para executar no repositório. As decisões foram minhas.

**Desafio.** Desenhar e construir um produto inteiro sem o Figma, direto no Claude Code. A primeira versão resolveu a base técnica. A segunda precisava fazer a experiência e a marca chegarem ao mesmo nível.

**Solução.** Criei um ambiente de design dentro do Claude Code, redesenhei o blog como uma ferramenta de design (réguas, guias, uma barra de vidro e um único vermelho), reescrevi o front-end com tokens próprios e simplifiquei a arquitetura para um site estático. Tudo com custo zero.

## 02 · Contexto

O blog publica textos longos sobre IA aplicada a design e produto, design engineering e prática profissional. O conteúdo é escrito no Sanity, e o site é feito em Next.js.

Mesmo sendo um projeto pequeno e autoral, trabalhei com o mesmo método que uso em times de produto. O design thinking guiou o entendimento e a exploração. O Lean UX transformou hipóteses em protótipos testáveis. O ágil organizou as entregas em incrementos curtos, e cada release gerou aprendizado que voltou para o backlog, no ciclo construir, medir e aprender do Lean Startup.

Antes de escrever qualquer linha, defini as regras do projeto:

- **Custo zero.** Se algo pedisse plano pago ou cartão, o trabalho parava.
- **Nenhum segredo no código.** Nenhum token ou chave no repositório.
- **Padrão de time experiente.** TypeScript estrito, acessibilidade WCAG 2.2 AA no mínimo, site rápido e responsivo.
- **Aprovação humana.** Commit e publicação só com o meu aval explícito.
- **Ciclos curtos.** Uma entrega de cada vez, validada antes da próxima.

## 03 · O desafio

O designDivergente foi o meu primeiro projeto construído direto no Claude Code, sem o Figma no meio. Desenhar sem a ferramenta de sempre foi o maior desafio do projeto.

A v5, primeira versão pública, já levava o meu repertório de design: não tinha cara de template gerado por IA. Mas, naquele momento, a prioridade era a base técnica. Eu estava focada na arquitetura, no fluxo de publicação e na integração com o Sanity. O blog funcionava bem, mas a experiência ainda não falava de design, e a marca designDivergente ainda não aparecia na interface.

> **Mídia 02 · imagem**  
> Arquivo: `midia/imagens/02-antes-depois-home.jpg`  
> Texto alternativo: Antes e depois da home no desktop

A v6 nasceu para resolver isso, com o foco no design: uma experiência boa de ler e navegar, e uma interface com a identidade do designDivergente. O diagnóstico da v5 apontou os pontos a melhorar:

- **Visual de biblioteca.** A base vinha da Untitled UI com Tailwind: bem resolvida, mas sem a marca do blog.
- **Leitura.** Os títulos usavam uma fonte mono em linhas longas, e no post a trilha de navegação e o bloco da autora vinham antes do conteúdo.
- **Navegação.** Busca, nuvem de tags e "Em destaque" estavam prontos para um volume de textos que o blog ainda não tinha, e os assuntos ficavam pouco visíveis.
- **Celular.** Blocos de código com rolagem lateral, a etiqueta do assunto "Serviço" colapsada e o título por cima da busca.
- **Código.** As primeiras versões tinham deixado camadas que o blog não precisava mais.

> **Mídia 03 · imagem**  
> Arquivo: `midia/imagens/03-celular-antes.jpg`  
> Texto alternativo: No celular, antes: home, post e os ajustes de código e de etiqueta

## 04 · Processo e decisões

### Um Figma dentro do Claude Code

Eu já desenhava a interface dentro do Claude Code, mas o design e o desenvolvimento aconteciam no mesmo lugar. Para o redesign, separei os dois. Criei um ambiente de design, a pasta `design/` do repositório, com um protótipo navegável em HTML, CSS e JavaScript.

Esse ambiente funcionou como o meu Figma. Eu conversava com o Claude Code e ajustava a interface ali, como faria num arquivo de design: tamanho da toolbar, capítulos no celular, contato, cores, movimento. A diferença é que cada tela já era real. Dava para sentir o alvo de toque, o ritmo da animação e o contraste do vidro sobre um fundo de verdade. Registrei 30 decisões de design no próprio protótipo: o que entra, o que sai e por quê.

Com o design fechado, integrei o ambiente de design ao ambiente de desenvolvimento. O protótipo virou a fonte da verdade, e a implementação tinha que copiá-lo exatamente. Foi assim que o redesign ficou pronto em dois dias.

### A IA executou. As decisões foram minhas.

> **Mídia 04 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/04-processo-em-ciclo.mp4`  
> Capa: `midia/videos/capas/04-processo-em-ciclo.jpg` · GIF: `midia/gifs/04-processo-em-ciclo.gif`  
> Texto alternativo: Processo em ciclo: backlog, ambiente de design, ambiente de desenvolvimento, testes, implementação e release

Usei o Claude para diagnóstico, planejamento, revisão e para escrever os prompts. O Claude Code executou no repositório, guiado por prompts que eu escrevia e revisava. A IA trabalhou sobre um artefato que eu desenhei, e não decidiu o design.

O processo é um ciclo, não uma linha reta. Cada release devolve aprendizado para o backlog, que alimenta a próxima rodada de design. Para isso funcionar, a IA trabalhou dentro de limites:

- um arquivo de instruções do projeto, com as fases, o custo zero e a regra de nenhum segredo no código;
- nenhuma dependência nova sem justificativa escrita;
- commit só com a minha aprovação.

Quando a IA se adiantou, eu parei: "eu pedi para você esperar". Cada ajuste visual foi validado no ambiente de design antes de a implementação ser liberada.

> IA acelera a execução. Direção, critério e qualidade continuam sendo de quem desenha.

### O conceito: o blog como uma ferramenta de design

Quem lê o blog se interessa por design e tecnologia. Então a interface fala a língua dessa pessoa: réguas X/Y emolduram todas as páginas, marcam a posição do cursor e deixam arrastar guias vermelhas, como num editor de design. O texto é tratado como um documento numa prancheta: papel branco, um único vermelho e tipografia calma.

> **Mídia 05 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/05-interacao-regua.mp4`  
> Capa: `midia/videos/capas/05-interacao-regua.jpg` · GIF: `midia/gifs/05-interacao-regua.gif`  
> Texto alternativo: Réguas X/Y com guias vermelhas arrastadas
> **Mídia 06 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/06-interacao-toolbar.mp4`  
> Capa: `midia/videos/capas/06-interacao-toolbar.jpg` · GIF: `midia/gifs/06-interacao-toolbar.gif`  
> Texto alternativo: Toolbar Liquid Glass com tooltips
> **Mídia 07 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/07-interacao-contato.mp4`  
> Capa: `midia/videos/capas/07-interacao-contato.jpg` · GIF: `midia/gifs/07-interacao-contato.gif`  
> Texto alternativo: Popover de contato
> **Mídia 08 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/08-interacao-tema.mp4`  
> Capa: `midia/videos/capas/08-interacao-tema.jpg` · GIF: `midia/gifs/08-interacao-tema.gif`  
> Texto alternativo: Troca de tema claro e escuro

### Design de interação: cada detalhe com uma função

- **Toolbar de vidro (Liquid Glass) no rodapé.** Na home, ela traz os assuntos, o contato e o tema. No post, só Início e tema. As teclas têm de 48 a 52px, um alvo de toque confortável. A referência foi o Instagram.
- **Contato num popover**, na ordem Instagram, LinkedIn, Portfólio e E-mail, com botão de copiar o e-mail.
- **Cards como mini páginas.** A capa se dissolve no papel e o resumo some num degradê.
- **Marca viva.** O "d" e o "D" de designDivergente ganham as formas do logo.
- **Movimento curto**, de 150 a 250ms, feito em CSS, sem biblioteca, e desligado para quem pede movimento reduzido.

### Leitura em primeiro lugar

Efeito nunca vence leitura. Os títulos saíram da fonte mono para a Google Sans Flex. A coluna tem 640px, e o texto tem 18px com entrelinha de 1,6. O post abre no título, com resumo e pontos-chave logo abaixo. Os capítulos ficam num trilho lateral no desktop e numa pílula de vidro no celular ("02/04" e o nome da seção).

> **Mídia 09 · imagem**  
> Arquivo: `midia/imagens/09-antes-depois-post.jpg`  
> Texto alternativo: Antes e depois do topo do post no desktop
> **Mídia 10 · imagem**  
> Arquivo: `midia/imagens/10-post-trilho-capitulos.jpg`  
> Texto alternativo: Post com o trilho de capítulos no desktop
> **Mídia 11 · imagem**  
> Arquivo: `midia/imagens/11-coluna-de-leitura.jpg`  
> Texto alternativo: Coluna de leitura com o resumo

### Código limpo: menos peças, mais controle

O código tinha crescido rápido nas primeiras versões. No redesign, a meta era deixar só o que um blog de leitura precisa.

- **Front-end próprio.** Troquei Tailwind e Untitled UI por CSS Modules com tokens próprios. O código usa os mesmos nomes do protótipo e do design system.
- **Menos dependências.** Saíram a reimplementação experimental do Next.js, o cache em banco de chave e valor e as rotas de servidor.
- **Site gerado no build.** Cada página vira HTML pronto, entregue pela Cloudflare como arquivo. Os filtros rodam no navegador, com os mesmos endereços, e metadados e SEO continuam no HTML.
- **Sem perda de SEO.** URLs, metadados, dados estruturados, sitemap e `llms.txt` foram preservados.

> **Mídia 12 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/12-fluxo-de-publicacao.mp4`  
> Capa: `midia/videos/capas/12-fluxo-de-publicacao.jpg` · GIF: `midia/gifs/12-fluxo-de-publicacao.gif`  
> Texto alternativo: Fluxo de publicação do Sanity ao leitor

### Design system: criado do zero, começando agora

Depois da implementação, documentei o sistema a partir do ambiente de design e do código em produção. É um design system que começa pequeno, do tamanho do blog, e vai crescer junto com ele. Cinco princípios guiam cada decisão.

> **Mídia 13 · imagem**  
> Arquivo: `midia/imagens/13-ds-principios.jpg`  
> Texto alternativo: Os cinco princípios do design system
> **Mídia 14 · imagem**  
> Arquivo: `midia/imagens/14-ds-cor.jpg`  
> Texto alternativo: Cor: um vermelho só, papel e tinta, nos temas claro e escuro
> **Mídia 15 · imagem**  
> Arquivo: `midia/imagens/15-ds-tipografia.jpg`  
> Texto alternativo: Tipografia: duas famílias e uma escala calma
> **Mídia 16 · imagem**  
> Arquivo: `midia/imagens/16-ds-espaco-layout.jpg`  
> Texto alternativo: Espaço e layout: réguas, margens e a coluna de 640px
> **Mídia 17 · imagem**  
> Arquivo: `midia/imagens/17-ds-vidro-forma-movimento.jpg`  
> Texto alternativo: Vidro, forma e movimento
> **Mídia 18 · imagem**  
> Arquivo: `midia/imagens/18-ds-componentes.jpg`  
> Texto alternativo: Componentes que nasceram no protótipo

O contraste foi medido em todos os pares de texto, nos dois temas. Três pontos de atenção ficaram registrados com transparência, todos no tema escuro: o vermelho como texto, as tags dentro dos cards e os números da régua, que são decorativos.

## 05 · Na prática

> **Mídia 19 · vídeo em loop, sem som**  
> Arquivo: `midia/videos/19-navegacao-completa.mp4`  
> Capa: `midia/videos/capas/19-navegacao-completa.jpg` · GIF: `midia/gifs/19-navegacao-completa.gif`  
> Texto alternativo: Navegação completa: régua, hover na marca, toolbar, contato, tema escuro e leitura de um post
> **Mídia 20 · imagem**  
> Arquivo: `midia/imagens/20-notebook-e-celular.jpg`  
> Texto alternativo: O blog no notebook e no celular
> **Mídia 21 · imagem**  
> Arquivo: `midia/imagens/21-temas-claro-escuro.jpg`  
> Texto alternativo: Temas claro e escuro
> **Mídia 22 · imagem**  
> Arquivo: `midia/imagens/22-celular-depois.jpg`  
> Texto alternativo: No celular, depois: home, post, pílula de capítulos aberta e tema escuro

## 06 · Resultados

- **Desempenho.** O PageSpeed do post no celular subiu de 91 para 99, com o LCP caindo de 3,5s para 2,0s. A home ficou com 98 no celular (mediana de 5 medições) e 100 no computador.
- **Acessibilidade, práticas recomendadas e SEO com nota 100**, no celular e no computador, com contraste medido nos dois temas.
- **Pronto para buscadores e para respostas de IA.** URLs, metadados, dados estruturados, sitemap e `llms.txt` foram pensados para SEO e também para AEO e GEO, a otimização para mecanismos de resposta e para IA generativa.
- **R$ 0 por mês** de hospedagem, só o domínio.
- **Redesign em 2 dias**, implementado a partir do ambiente de design.

> **Mídia 23 · imagem**  
> Arquivo: `midia/imagens/23-pagespeed.jpg`  
> Texto alternativo: PageSpeed Insights da home no computador: 100 em desempenho, acessibilidade, práticas recomendadas e SEO

## 07 · Aprendizados

1. **Com a execução fácil, decidir bem é o trabalho.** Quando a IA implementa em dias, o valor está na qualidade das decisões de design: o que entra, o que sai e por quê.
2. **Com IA, o trabalho de quem desenha sobe de nível.** A IA executa rápido. Por isso regras, ciclos e pontos de aprovação viram parte do design.
3. **Código limpo é parte da experiência.** Menos peças deixaram o site mais rápido, mais barato e mais fácil de manter.
4. **Transparência gera autoridade.** Registrar os três pares de contraste que ficaram abaixo do ideal vale mais do que prometer um sistema perfeito.

## 08 · Quer ir mais fundo?

O blog está no ar em [designdivergente.blog](https://designdivergente.blog). Se quiser conversar sobre o processo, o design system ou como eu trabalho com IA, me chama.
