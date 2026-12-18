Run from the repository root after npm run build. Install playwright-core, axe-core and smtp-server in a temporary directory outside this checkout and point NODE_PATH to its node_modules. The checks use Chrome.

- node qa/routes.cjs checks the site at http://127.0.0.1:3000 or a supplied public base URL. The POST test uses an empty invalid payload.
- node qa/smtp.cjs starts a separate local instance and loopback-only test receiver. Use ports 3012 and 25251 on a development computer. All recipient addresses use the reserved .invalid domain. Never configure CONTACT_LOCAL_TEST on a hosted system.
