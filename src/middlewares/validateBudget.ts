import {TOTAL_AMOUNT} from "../app/db.js";
import type {NextFunction, Request, Response} from "express";
import type {CreateBudgetDto, UpdateBudgetDto} from "../types/index.types.js";

type BodyBudget = CreateBudgetDto | UpdateBudgetDto;

export const validateBudget =<T extends BodyBudget>(req: Request<T>, res: Response, next: NextFunction) => {
    const {title, budget} = req.body;

    if(typeof title !== 'string' || typeof budget !== 'number' || budget <= 0) {
        return res.status(400).json({message: 'Invalid title or budget. Title must be a string and budget must be a positive number.'})
    }
    if(budget > TOTAL_AMOUNT) {
        return res.status(400).json({message: `Budget exceeds the total available amount of ${TOTAL_AMOUNT}.`})
    }
    next();
};