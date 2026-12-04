# Integração com a SApólis Vision

## Mudanças no `index.html`

1. **Cartão "Descubra São Paulo" (`visEntry`):** novo botão "Explorar Comunidade Vision", com a ação `cvopen`.
2. **"Como funciona e privacidade" (`visHow`):** novo cartão "Comunidade Vision". O texto de privacidade passou a dizer que a foto só fica guardada se a pessoa decidir publicá-la, e mesmo assim só neste aparelho.
3. **Tela de descoberta (`visDiscover`):** dois botões novos:
   - "Compartilhar descoberta" (ação `cvsharevis`);
   - "Ver o que a Comunidade Vision descobriu" (ação `cvfromvis`).

   Os botões que já existiam continuam iguais: Explorar a lição, Conhecer a história e Ver no mapa.
4. **Arquivos:** inclusão de `ui/cvision.css`, `ui/cvision-data.js` e `ui/cvision.js`.

## Reconhecimento: regras de honestidade

- O Vision **não** tem serviço de reconhecimento conectado (`VISION.recognize` não tem endpoint configurado).
- **Exemplo demonstrativo (origem `demo`):** o editor mostra **"Sugestão demonstrativa — confirme o local"** e exige a confirmação.
- **Lugar escolhido pela pessoa (no mapa ou na lista):** não há sugestão, então não há aviso.
- Em nenhum ponto a interface diz que uma foto qualquer foi reconhecida automaticamente.

## Foto da câmera

Quando a descoberta veio da câmera (`VS.src === 'cam'`), o editor oferece "Usar a foto da câmera". A foto só é anexada se a pessoa tocar no botão.
