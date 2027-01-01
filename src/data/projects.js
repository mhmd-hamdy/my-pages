// One entry per project. `demo` stays null until that project has a live URL;
// the card shows the live link only when there is one to show.
export const projects = [
  {
    name: 'MHMD Store',
    blurb:
      'A storefront with a product catalogue, a cart that keeps its quantities between visits, and a checkout that writes a real order record.',
    stack: ['React', 'React Router', 'Vite'],
    image: 'screenshots/storefront.png',
    repo: 'https://github.com/mhmd-hamdy/ecommerce-project',
    demo: null,
  },
  {
    name: 'Products API',
    blurb:
      'A small Express JSON API: three data endpoints plus a health check, with validation on every input and JSON error bodies.',
    stack: ['Node.js', 'Express', 'node:test'],
    image: 'screenshots/api.png',
    repo: 'https://github.com/mhmd-hamdy/node-js',
    demo: null,
  },
  {
    name: 'Email splitter',
    blurb:
      'A one-page tool that splits an address into its name and domain parts, and says exactly what is wrong when it cannot.',
    stack: ['JavaScript', 'Bootstrap', 'node:test'],
    image: 'screenshots/email-splitter.png',
    repo: 'https://github.com/mhmd-hamdy/my-projects',
    demo: null,
  },
]

export const contactEmail = 'mhmdhamdy.js@gmail.com'

export const links = [
  { label: 'GitHub', href: 'https://github.com/mhmd-hamdy' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mhmd-hamdy-io' },
]

export const tools = ['React', 'JavaScript', 'Node.js', 'Express', 'HTML and CSS', 'Git']
