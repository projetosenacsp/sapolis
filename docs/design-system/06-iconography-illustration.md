# 06 · Ícones e ilustração

## Objetivo
Manter os ícones legíveis e não distorcidos, e a ilustração com significado.

## Princípios
- Um ícone representa uma ação ou categoria, não decora.
- Ilustração só onde comunica algo: capa, estado vazio, conclusão.
- Arte original sempre. Placeholder nunca substitui arte existente.

## Regras visuais
- Os ícones são símbolos SVG inline (`#i-*`), com traço uniforme, `currentColor`, em 16, 20 e 24 px.
- Ícone dentro de forma (hexágono, círculo): a forma não deforma o ícone. Ele mantém proporção e centro.
- **Nunca usar Σ para Matemática.** Usar o ícone "M" (`#i-m`), por decisão do usuário.
- As capas das disciplinas (`capas/*.jpg`, `capas/areas/*.webp`) não levam ícones sobrepostos.

## Regras de comportamento
- Imagem com `loading="lazy"` fora da primeira dobra, e `decoding="async"`.
- Sempre que possível, imagem com `width` e `height` para não deslocar o layout.

## Tokens
- Tamanhos de ícone: 16, 20 e 24 px.
- Formatos: `webp` para capas novas, `png` com transparência para recortes.

## Exemplos
O ícone `#i-pin` ao lado do nome de um lugar no mapa.

## Contraexemplos
- Um ícone esticado dentro de um hexágono.
- Uma capa gerada automaticamente no lugar da arte original.
- A referência `#ill0` sem o símbolo definido (bug atual, D3 da auditoria).

## Acessibilidade
- Ícone decorativo com `aria-hidden="true"`.
- Ícone sozinho num botão com `aria-label`.
- Imagem com conteúdo com `alt` descritivo.

## Responsividade
As capas usam `object-fit: cover` com ponto focal (`object-position`) definido por arte, para não cortar detalhes.

## Critérios de aceite
- Toda referência `<use href>` aponta para um símbolo existente.
- Nenhuma imagem quebrada nas 6 larguras de teste.
