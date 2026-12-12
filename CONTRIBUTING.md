# Contributing to FreshCart

Thanks for your interest. Bug reports, fixes, new products and documentation updates are all welcome.

## Report a bug

Open an issue on GitHub and include:

- What you did
- What you expected
- What happened instead
- Your Node.js version and operating system
- Any error text from the browser console or the terminal

## Send a change

1. Fork the repository.
2. Clone your fork and install dependencies:

   ```bash
   git clone https://github.com/<your-username>/Fresh-Cart.git
   cd Fresh-Cart
   npm install
   ```

3. Create a branch with a short name:

   ```bash
   git checkout -b fix/cart-total
   ```

4. Make your change. Keep one topic per branch.
5. Run the server and try your change at <http://localhost:3000>:

   ```bash
   npm start
   ```

6. Run the checks that CI runs:

   ```bash
   deno lint
   deno test -A
   ```

7. Commit with a short message that says what changed:

   ```bash
   git commit -m "Fix cart total rounding"
   ```

8. Push the branch and open a pull request against `main`.

## Code style

- Frontend: plain HTML, CSS and JavaScript in `public/`. No framework and no build step.
- Server: CommonJS in `server.js` and `routes/`. Use `require` and `module.exports`.
- Keep the existing indentation and quote style.
- Do not leave unused imports, variables or parameters. Prefix a parameter with `_` only when the position matters, for example `(_req, res)`.
- Comments: short, and only where the code is not clear.

## Pull request checklist

- [ ] The change has one topic.
- [ ] The app starts with `npm start` and the page loads.
- [ ] `deno lint` passes.
- [ ] `deno test -A` passes.
- [ ] The README is updated if behavior or setup changed.

## Add a product

Products live in `data/products.js`. Add one object to the list with these fields:

```js
{ id: "f7", name: "Pear", category: "Fruits", price: 2.99, emoji: "🍐", description: "Sweet green pears", unit: "kg", inStock: true }
```

Use a unique `id`. Run `deno test -A` to check the data.

## Security

Do not open a public issue for a security problem. Follow [SECURITY.md](SECURITY.md) instead.

## License

Your contribution is released under the MIT License, the same as the project.
