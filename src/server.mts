import { openStore } from "./store.mjs";
import { orderServer } from "./http.mjs";
import { parseListenPort } from "./server-port.mjs";

const port = parseListenPort(process.env.PORT);
const store = openStore();
const server = orderServer(store);
server.once("close", () => { void store.pool.close(); });
for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => server.close());
server.listen(port, "127.0.0.1");
