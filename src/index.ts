import express, { Response, Request } from "express";
import dotenv from "dotenv";
import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;

app.get("/", async (req: Request, res: Response) => {
  const data = await prisma.user.findMany();

  res.json(data);
});

app.listen(PORT, () => console.log("app is listening to port: ", PORT));
