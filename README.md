# Ohana

Protótipo estático de adoção responsável com 16 telas e dois acessos diretos.

- **Usuário** · Explore o catálogo, consulte o perfil de um cão e simule um pedido de adoção.
- **ONG** · Abra o painel, consulte os perfis dos cães e analise as solicitações fictícias.

## Rodar localmente

Execute este comando na pasta do projeto.

```sh
python -m http.server 8080
```

Abra [http://localhost:8080](http://localhost:8080). O servidor local permite que o navegador carregue os módulos JavaScript. O GitHub Pages publica a raiz da branch `main`, sem etapa de build.

## Estrutura

- `index.html` carrega o app. `app.js` controla a navegação e as interações da demonstração.
- `scripts/` reúne os dados fictícios, a navegação, os componentes e as telas agrupadas por área.
- `styles/` reúne os estilos compartilhados e os estilos específicos de acesso, adoção e ONG.

Os formulários usam dados fictícios e simulam as ações sem envio a um servidor. Os créditos das fotos estão no rodapé do site. Dela Gothic One e Manrope são distribuídas sob a licença SIL OFL, disponível na pasta `assets`.
