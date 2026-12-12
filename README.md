# CardByReact

A React + Vite project built while learning component-based architecture in React—extracting data from an array of objects (`jobData`) and passing it from parent (`App`) to child (`Card`) components via props to render job listing cards.

**Live Demo:** [https://cardreactcomp.netlify.app/](https://cardreactcomp.netlify.app/)

## Features

- Reusable `Card` component receiving dynamic props (`logo`, `company`, `posted`, `designation`, `jobtype`, `experience`, `salary`, `location`)
- Renders multiple job cards dynamically from a structured data array in `src/App.jsx`
- Clean icons powered by `lucide-react`

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Lucide React](https://lucide.dev/)

## Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   └── Card.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deploy on Netlify

- **Build command:** `npm run build`
- **Publish directory:** `dist`

---

Created by **Yashwant Namdev**  
GitHub: [@CodeCrafterYashwant](https://github.com/CodeCrafterYashwant)
