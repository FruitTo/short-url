import express, { Express } from "express"
import cors from "cors"
import path from "path"
import "dotenv/config"

import shortUrlRoute from "./routes/shortUrlRoute"
import redirectRoute from "./routes/redirectRoute"
import historyRoute from "./routes/historyRoute"
import deleteRoute from "./routes/deleteRoute"

const app: Express = express();
app.use(cors())
   .use(express.urlencoded())
   .use(express.json())

// Set static directory.
app.use("/qrcode", express.static(path.join(__dirname, "/", "qrcode")));

try {
   shortUrlRoute(app);
   historyRoute(app);
   deleteRoute(app);

   redirectRoute(app);
}catch(error) {
   console.log(error);
}

app.listen(process.env.SERVER_PORT, () => {
   console.log(`Server : ${process.env.SERVER_PORT} is online.`)
})
