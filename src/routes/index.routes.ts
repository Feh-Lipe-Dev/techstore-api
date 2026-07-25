import { Router } from "express";
import type { Request, Response } from "express";

const routes = Router();

routes.get("/healthcheck", (req: Request, res: Response) => {
    res.status(200).json({
        message: "API TechStore funcionando!"
    });
})

routes.get("/sobre", (req: Request, res: Response) => {
    res.status(200).json({
        empresa: "TechStore",
        versao: "1.0.0",
        tecnologia: "Node.js, Express e Typescript"
    });
})

routes.get("/produtos", (req: Request, res: Response) => {
    const produtos = [
        {
            id: 1,
            nome: "Notebook Gamer",
            preco: 5000.00
        },
        {
            id: 2,
            nome: "Teclado Gamer",
            preco: 489.99
        }
    ];

    res.status(200).json(produtos);
})

export default routes;
