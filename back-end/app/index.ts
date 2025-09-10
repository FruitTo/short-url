import express, { Express } from "express"
import cors from "cors"
import "dotenv/config"

import urlRoute from "./routes/urlRoute"
import root from "./routes/root"

const app: Express = express();
app.use(cors())
   .use(express.urlencoded())
   .use(express.json())

root(app);

try {
   urlRoute(app);
}catch(error) {
   console.log(error);
}

app.listen(process.env.SERVER_PORT, () => {
   console.log(`Server : ${process.env.SERVER_PORT} is online.`)
})
