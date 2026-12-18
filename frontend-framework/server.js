import jsonServer from "json-server";
import { validate } from "./src/validation.js";

export function createApi(file = "db.json") {
  const app = jsonServer.create();
  const router = jsonServer.router(file);
  app.use(jsonServer.defaults({ logger: false }));
  app.use(jsonServer.rewriter({ "/product/:id": "/products/:id" }));
  app.use(jsonServer.bodyParser);
  const products = () => router.db.get("products");
  app.get("/products", (req, res) => {
    res.json(
      products()
        .value()
        .filter((p) => !p.deletedAt),
    );
  });
  app.get("/trash", (req, res) => {
    res.json(
      products()
        .value()
        .filter((p) => p.deletedAt)
        .sort((a, b) => b.deletedAt.localeCompare(a.deletedAt)),
    );
  });
  app.patch("/trash/:id/restore", (req, res) => {
    const item = products().getById(req.params.id).value();
    if (!item?.deletedAt) return res.sendStatus(404);
    const { deletedAt, ...restored } = item;
    products().replaceById(item.id, restored).write();
    res.json(restored);
  });
  app.delete("/trash/:id", (req, res) => {
    const item = products().getById(req.params.id).value();
    if (!item?.deletedAt) return res.sendStatus(404);
    products().removeById(item.id).write();
    res.sendStatus(204);
  });
  app.use((req, res, next) => {
    if (req.method === "OPTIONS") return next();
    const match = req.path.match(/^\/products\/(\d+)\/?$/);
    if (req.method === "POST" ? !/^\/products\/?$/.test(req.path) : !match)
      return res.sendStatus(404);
    const current = match && products().getById(match[1]).value();
    if (match && (!current || current.deletedAt)) return res.sendStatus(404);
    if (req.method === "GET" || req.method === "HEAD") return res.json(current);
    if (req.method === "DELETE") {
      products()
        .updateById(current.id, { deletedAt: new Date().toISOString() })
        .write();
      return res.sendStatus(204);
    }
    if (!["POST", "PUT", "PATCH"].includes(req.method))
      return res.sendStatus(405);
    delete req.headers["x-http-method-override"];
    const fields = ["name", "price", "description", "image"];
    req.body = Object.fromEntries(
      Object.entries(req.body ?? {}).filter(([key]) => fields.includes(key)),
    );
    const errors = validate(
      req.method === "PATCH" ? { ...current, ...req.body } : req.body,
    );
    if (Object.keys(errors).length) return res.status(422).json(errors);
    next();
  });
  app.use(router);
  return app;
}

if (import.meta.main) {
  const PORT = process.env.PORT || 3000;

  createApi().listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}
