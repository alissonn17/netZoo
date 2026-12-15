# NetZoo

NetZoo é um site educativo para explorar animais e conhecer informações sobre cada espécie.

## Funcionalidades

- Página inicial com apresentação do projeto.
- Catálogo de animais com nome, nome científico, espécie, classe e descrição.
- Modal com os detalhes do animal selecionado.
- Página com informações sobre o projeto.

## Como executar

O projeto usa HTML, CSS e JavaScript sem etapa de build. Como o JavaScript usa módulos ES, sirva a pasta `src` por HTTP em vez de abrir os arquivos diretamente.

Com Python instalado, execute na raiz do repositório:

```bash
python -m http.server 8000 --directory src
```

No Windows, também é possível usar `py` no lugar de `python`:

```powershell
py -m http.server 8000 --directory src
```

Depois, abra `http://localhost:8000` no navegador. As páginas do catálogo e sobre ficam em `/pages/animais.html` e `/pages/sobre.html`.

## Estrutura

```text
src/
├── controller/   # Controle dos dados e da exibição dos animais
├── data/         # Dados dos animais
├── img/          # Imagens do site
├── model/        # Modelo de animal
├── pages/        # Páginas Animais e Sobre
├── styles/       # Estilos específicos das páginas
├── view/         # Criação dos cards de animais
├── index.html    # Página inicial
├── script.js     # Inicialização e interação do catálogo
└── style.css     # Estilos compartilhados
```
