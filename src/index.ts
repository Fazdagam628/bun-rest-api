import { Elysia } from "elysia";

const app = new Elysia().get("/", () => "Hello Elysia")
.get('/posts/:id', ({params: {id}}) => {return {id, title:`Learn Bun with id ${id}`}})
.listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
