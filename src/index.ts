import "module-alias/register"
import express from "express"
import { Request, Response } from "express"
// import Person from "@/Person"
// console.log("Hello, World!")

// //const t = "teste"

// const p = new Person("Felipe", 30)
// console.log(p.name)

const app = express()

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!").status(200)
})

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000")
})
