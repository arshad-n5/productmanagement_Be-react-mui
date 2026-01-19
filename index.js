// import json server
const jsonServer = require("json-server");
//returns an express server to perform crud operations
const server = jsonServer.create();
//returns middlewares
const middleWares = jsonServer.defaults();
//middlewares -json parsing,cors
const route = jsonServer.router("db.json");
server.use(middleWares);
server.use(route);

//port
const PORT = 3000 || process.env.PORT;

//server listen port
server.listen(PORT, () => {
  console.log(`Server is listening to ${PORT}`);
});
