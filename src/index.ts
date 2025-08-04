import { Elysia, t } from "elysia";
import { plugin } from "./plugin";
import { signinDTO } from "./models";

// Define Plugin

// Application
const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .use(plugin)
  .state({
    id: 1,
    email: "Fauzanmasud628@gmail.com",
  })
  .decorate("getDate", () => Date.now())
  .get("/post/:id", ({ params: { id } }) => {
    return { id, title: `Learn Bun with id ${id}` };
  })
  .post("/post", ({ body, set, store }) => {
    console.log(store);
    set.status = 201;
    return body;
  })
  .get("/track/*", () => {
    return "Track Router";
  })
  .get("/tracks", ({ store, getDate }) => {
    // return new Response(
    // JSON.stringify({
    // tracks: ["Anima", "Aquatic", "Vampire"],
    // }),{
    // headers:{
    // 'Content-Type': 'application/json'
    // }
    // }
    // );
    console.log(store);
    console.log(getDate());
    console.log(store["plugin-version"]);
    return { tracks: ["Anima", "Aquatic", "Vampire", "New Songs"] };
  });

// User
app.group("/user", (app) =>
  app
    .post("/sign-in", ({ body }) => body, {
      body: signinDTO,
      response: signinDTO,
    })
    .post("/sign-up", () => "Signup Route")
    .post("/profile", () => "Profile Route")
    .post("/:id", () => "User by id Route")
);

// Version
app
  .group("/v1", (app) =>
    app
      .post("/", () => "Version 1")
      .group("/products", (app) =>
        app
          .post("/", () => "Create Product")
          .get("/:id", ({ params: { id } }) => id, {
            params: t.Object({
              id: t.Numeric(),
            }),
          })
          .put("/:id", () => "Update Product By Id")
          .delete("/:id", () => "Delete Product By Id")
      )
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
