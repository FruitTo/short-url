import { Express } from "express"
import deleteControll from "../controllers/deleteControll"
export default function deleteRoute(app: Express){
    app.delete("/delete/:id", deleteControll)
}