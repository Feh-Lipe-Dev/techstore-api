import { Router } from "express";
import type { Request, Response } from "express";
import { get } from "node:http";
import { json } from "node:stream/consumers";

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

    if (!produtos) {
        res.status(200).json({
            message: "Nenhum produto encontrado."
        })
    }

    res.status(200).json(produtos);
})

routes.get("/categorias", (req: Request, res: Response) => {
    const categorias = [
        "Eletrônicos",
        "Eletrodomésticos",
        "Jogos e Consoles",
    ];

    if (!categorias) {
        res.status(200).json({
            message: "Nenhuma categoria listada."
        })
    }

    res.status(200).json(categorias);
})

routes.get("/status", (req: Request, res: Response) => {
    const status = [
        {
            status: "Aguardando pagamento"
        },
        {
            status: "Em trânsito"
        },
        {
            status: "Entregue"
        },
    ]

    if (!status) {
        res.status(200).json({
            message: "Nenhum cliente encontrado."
        })
    }

    res.status(200).json(status);
})

routes.get("/clientes", (req: Request, res: Response) => {
    const clientes = [
        {
            nome: "Felipe",
            email: "felipe.email.com"
        },
        {
            nome: "Ana",
            email: "ana.silva.email.com"
        },
        {
            nome: "Carlos",
            email: "carlos.santos.email.com"
        },
        {
            nome: "Mariana",
            email: "mariana.oliveira.email.com"
        },
        {
            nome: "Lucas",
            email: "lucas.ferreira.email.com"
        },
        {
            nome: "Juliana",
            email: "juliana.lima.email.com"
        },
        {
            nome: "Rafael",
            email: "rafael.rocha.email.com"
        },
        {
            nome: "Camila",
            email: "camila.almeida.email.com"
        },
        {
            nome: "Thiago",
            email: "thiago.pereira.email.com"
        },
        {
            nome: "Isabela",
            email: "isabela.martins.email.com"
        }
    ]

    if (!clientes) {
        res.status(200).json({
            message: "Nenhum cliente encontrado."
        })
    }

    res.status(200).json(clientes);
})

export default routes;
