import express, { Express } from "express"
import cors from "cors"
import path from "path"
import "dotenv/config"

import shortUrlRoute from "./routes/shortUrlRoute"
import { redirectRoute } from "./routes/redirectRoute"

const app: Express = express();
app.use(cors())
   .use(express.urlencoded())
   .use(express.json())

app.use("/qrcode", express.static(path.join(__dirname, "/", "qrcode")));

try {
   shortUrlRoute(app);
   redirectRoute(app);
}catch(error) {
   console.log(error);
}

try {
   redirectRoute(app);
}catch(error) {
   console.log(error);
}

app.listen(process.env.SERVER_PORT, () => {
   console.log(`Server : ${process.env.SERVER_PORT} is online.`)
})
