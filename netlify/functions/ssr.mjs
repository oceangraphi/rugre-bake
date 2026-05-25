import handler from "../../dist/server/server.js";

export default async (request, context) => {
  return handler.fetch(request, process.env, context);
};

export const config = {
  path: "/*",
  preferStatic: true,
};
