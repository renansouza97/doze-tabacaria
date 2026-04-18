# Do Zé Tabacaria — Site React

Site institucional da **Do Zé Tabacaria | Headshop & Conveniência** construído com React + Vite.

## 🚀 Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo desenvolvimento
npm run dev

# 3. Build para produção
npm run build

# 4. Preview do build
npm run preview
```

## 📁 Estrutura do projeto

```
doze-tabacaria/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── Sobre.jsx / .module.css
│   │   ├── Menu.jsx / .module.css
│   │   ├── Contato.jsx / .module.css
│   │   ├── InstagramCTA.jsx / .module.css
│   │   └── Footer.jsx / .module.css
│   ├── data/
│   │   └── menu.js          ← produtos organizados por categoria
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## ✏️ Como personalizar

### Produtos
Edite o arquivo `src/data/menu.js` para adicionar, remover ou alterar produtos nas 3 categorias: **tabacaria**, **headshop** e **conveniência**.

### Contato
Edite `src/components/Contato.jsx` — as constantes no topo do arquivo:
```js
const WHATSAPP = '5551993944565'
const INSTAGRAM = 'https://www.instagram.com/dozetabacaria/'
```

### Cores
Edite as variáveis CSS em `src/index.css`:
```css
:root {
  --gold: #C9A84C;
  --dark: #0F0D0A;
  --cream: #F5EDD8;
  ...
}
```

### Horários
Edite o array `items` em `src/components/Contato.jsx`.

## 🛠 Tecnologias
- React 18
- Vite 5
- CSS Modules
- Google Fonts (Playfair Display + Barlow)
