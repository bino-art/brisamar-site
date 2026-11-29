# Brisa Mar Imóveis: análise do site atual (brisamarimoveis.com)

Medido em 28/11/2026 no Chrome, em desktop (1440 px) e celular (390 px). "Celular lento" = simulação de 4G lento com CPU 4x mais fraca. Foram vistas as 8 páginas principais e uma página de imóvel.

## O que existe hoje

- Plataforma Jetimob (Next.js), com o selo "jetimob" no rodapé. É um modelo igual ao de milhares de imobiliárias.
- Home: um topo com foto de pôr do sol e busca, 4 imóveis, 2 posts do blog e rodapé. Quase nada além disso.
- 57 imóveis à venda (45 no Cassino), 2 que também estão para aluguel (cód. 56 e 60) e 1 lançamento (Ilha Di Capri).
- Identidade: logo com onda azul-marinho e azul-claro, azul-marinho `#00124D`, fundo claro `#FAFAFA`, botão verde do WhatsApp `#25D366`, fonte padrão do sistema.
- CRECI 71592, WhatsApp (53) 99951-6106, Instagram e Facebook @brisamar.imob.

## O que está bom (manter)

1. **Logo e nome fortes**, com a onda. O azul-marinho transmite confiança.
2. **Texto institucional bem escrito** (transparência, acompanhamento da primeira conversa à conclusão do negócio, atendimento personalizado). Falta só aparecer na home.
3. **Página do imóvel completa:** área, terreno, quartos, suítes, banheiros, vagas, descrição, comodidades, selo "Financiável", formulário e WhatsApp. Marca d'água da logo nas fotos.
4. **SEO básico certo:** canonical, sitemap, robots, dados estruturados (`RealEstateAgent`, `Organization`, `BreadcrumbList`), `lang="pt-BR"`.
5. **WhatsApp flutuante** em todas as páginas e blog ativo.

## Problemas, do mais grave ao menos

### Desempenho e experiência no celular (a maior parte do tráfego)
| Medida | Resultado | Referência |
|---|---|---|
| Primeira imagem principal (LCP), celular lento | **18,0 s** | bom: até 2,5 s |
| Pulo de layout (CLS), celular lento | **0,59** | bom: até 0,1 |
| Pulo de layout (CLS), desktop | **0,22** | bom: até 0,1 |
| Peso da home | 1,0 MB, 76 requisições | |
| Peso da lista de venda | 1,5 MB, 90 requisições | |
| Peso do contato | 1,3 MB | |

- Na home do celular, o carrossel de imóveis aparece como **caixas cinzas vazias** antes de carregar.
- O **aviso de cookies cobre o topo** da home no primeiro acesso, onde ficam o título e a busca.

### Acessibilidade
- `user-scalable=no` e `maximum-scale=1` impedem dar zoom no celular. Isso falha o critério básico de acessibilidade (WCAG 1.4.4) e atrapalha quem tem baixa visão.
- **32 de 35 imagens da home sem texto alternativo** (todas as fotos de imóveis).
- Textos cinza claros (`#959595` sobre branco, contraste de uns 2,9:1) em "Cód." e rótulos, abaixo do mínimo de 4,5:1.

### Conversão (o que faz o visitante virar contato)
- **O telefone não aparece escrito** no cabeçalho: só um ícone de telefone. O WhatsApp só aparece no botão flutuante.
- **Formulário com 492 opções de país** no campo de telefone, e o exemplo de DDD é `(11) 99123-4567`, de São Paulo. Para um cliente de Rio Grande, o telefone deveria ser nacional e já vir com o `(53)`. O e-mail é obrigatório, o que afasta quem só quer o WhatsApp.
- **Nenhum botão "Agendar visita"** nos cards nem na página do imóvel. Só "Whatsapp" e o formulário.
- Sem simulação ou orientação de financiamento, apesar do selo "Financiável".
- Sem captura para quem ainda não achou o imóvel (alerta de novos imóveis).
- A busca da home aceita só uma frase em "Localização" e não tem quartos nem faixa de preço. "Buscar por código" é um link branco pequeno sobre a foto.
- A página **"Venda seu imóvel"** é só texto. Não tem formulário nem botão de WhatsApp com a mensagem pronta.

### Confiança e credibilidade
- **CRECI só no rodapé**, sem número de imóveis, tempo de mercado, equipe, endereço, mapa ou avaliações.
- A página Institucional é **só texto**, sem foto, sem equipe e sem endereço.
- Nenhuma prova social (avaliações do Google, casos, depoimentos).

### SEO e conteúdo
- A página `/paginas/venda-seu-imovel` usa o **mesmo título e a mesma descrição da home**.
- Títulos em caixa alta e sem acento: "Institucional | BRISA MAR IMOVEIS". A descrição da página Institucional vem de um texto padrão da plataforma ("informações apresentadas sobre nossa instituição").
- H1 de `/venda` e `/alugar` é só **"Imóveis"**, sem "à venda no Cassino" nem "para alugar".
- `og:image` declarada como 300 x 300, mas o arquivo é 522 x 300, então o link compartilhado no WhatsApp corta a logo.
- **Sem páginas por bairro** (Cassino, Bolaxa, Centro) nem de "Morar no Cassino" no menu, embora o blog tenha o texto.
- **Aluguel com 2 imóveis** e lançamento com 1: as páginas ficam quase vazias e passam imagem de pouco movimento.

### Identidade visual
- Só azul-marinho, branco e cinza: **falta uma cor de apoio** e hierarquia. O pôr do sol do topo é quente e o resto da página é frio, sem ligação entre os dois.
- Textos dos cards em 12 a 13 px, muito pequenos no celular.
- A marca d'água repetida sobre as fotos mostra a marca, mas cobre o imóvel.

## Oportunidades (o que a versão nova faz)

| Problema | Resposta na versão nova |
|---|---|
| Home vazia | Seções de credibilidade, bairros, venda, blog, perguntas e contato |
| Busca fraca | Pretensão, tipo, bairro, quartos, preço e código; filtros que valem na lista também |
| Poucos imóveis na vitrine | Aba "Todos os imóveis" com filtros e ordem, e cada card abre a página do imóvel |
| Sem confiança | CRECI no topo, números reais do catálogo, texto institucional na home e como funciona cada etapa |
| Sem diferencial | **Tour em vídeo** do imóvel (a LP que estamos montando) em destaque |
| Contato difícil | WhatsApp com mensagem pronta em todo card, telefone escrito, formulário só com nome e WhatsApp com máscara `(53)` |
| Acessibilidade | Zoom liberado, fotos com texto alternativo, contraste e fonte maiores, foco visível |
| Celular lento | Páginas leves, imagens em WebP e dimensões fixas (sem pulo de layout) |
| SEO | Títulos e descrições por página, H1 com bairro e cidade, páginas por bairro e `og:image` correta |
| Identidade | Azul-marinho `#00124D` + azul-onda `#A4D4FF` (da logo) + dourado do pôr do sol `#F2A33A` de apoio |

## Dependências e pendências

- A nova versão é uma **prévia estática** com os imóveis copiados do site atual (foto, tipo, bairro, preço, área, quartos, vagas, código). Para entrar no ar com o estoque sempre atualizado, ela precisa ser ligada à Jetimob (ela oferece integração por API ou feed). Isso é decisão e contrato do cliente.
- Dados que **não existem** no site atual e ficaram como "a preencher": endereço da sede, horário de atendimento, tempo de mercado, equipe, avaliações do Google.
- As fotos dos imóveis são do cliente. Antes de publicar, confirmar o uso.
