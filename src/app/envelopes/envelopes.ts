import express from "express";
import {envelopeServices, TOTAL_AMOUNT} from "../db.js";
import {validateBudget} from "../../middlewares/validateBudget.js";
import type {CreateBudgetDto, UpdateBudgetDto} from "../../types/index.types.js";
const envelopesRouter = express.Router();


envelopesRouter.get('/', (req, res) => {
    res.status(200).json({
        data: envelopeServices.getAllBudgets(),
        availableAmount: TOTAL_AMOUNT,
    })
});

envelopesRouter.post('/', validateBudget<CreateBudgetDto>, (req, res) => {
    const {title, budget} = req.body;

    if(!title || !budget) {
        return res.status(400).json({message: 'Title and budget are required'})
    }
    const newBudget = envelopeServices.createBudget({title, budget});
    if(!newBudget) {
        return res.status(400).json({message: 'Failed to create budget'})
    }
    res.status(201).send({
        message: 'Budget created successfully',
        data: newBudget,
        availableAmount: TOTAL_AMOUNT,
    })
});

envelopesRouter.get('/:id', (req, res) => {
    const {id} = req.params;
    if(!id) return res.status(400).json({message: 'Id is required'})
    const budget = envelopeServices.getBudgetById(id);
    if(!budget) {
        return res.status(404).json({message: 'Budget not found'})
    }
    res.status(200).json({
        data: budget,
        availableAmount: TOTAL_AMOUNT,
    })
});

envelopesRouter.put('/:id', validateBudget<UpdateBudgetDto>, (req, res) => {
    const { id } = req.params;
    const {title, budget} = req.body;

    if(!id) return res.status(400).json({message: 'Id is required'})
    if(!title || !budget) {
        return res.status(400).json({message: 'Title and budget are required'})
    }
    const updatedBudget = envelopeServices.updateBudget(id, {title, budget});
    if(!updatedBudget) {
        return res.status(404).json({message: 'Budget not found or insufficient funds'})
    }
    res.status(200).json({
        message: 'Budget updated successfully',
        data: updatedBudget,
        availableAmount: TOTAL_AMOUNT,
    })
});

envelopesRouter.delete('/:id', (req, res) => {
    const {id} = req.params;
    if(!id) return res.status(400).json({message: 'Id is required'})
    const deleted = envelopeServices.deleteBudget(id);
    if(deleted === null) {
        return res.status(404).json({message: 'Budget not found'})
    }
    if(!deleted) {
        return res.status(400).json({message: 'Failed to delete budget'})
    }
    res.status(200).json({
        message: 'Budget deleted successfully',
        availableAmount: TOTAL_AMOUNT,
    })
});

// transfer budget
envelopesRouter.post('/transfer', (req, res) => {
    const {fromId, toId, amount} = req.body;
    if(!fromId || !toId || !amount) return res.status(400).json({message: 'All fields are required'})
    const transferredBudget = envelopeServices.transferBudget(fromId, toId, amount);
    if(!transferredBudget) {
        return res.status(400).json({message: 'Failed to transfer budget. Check if the source and destination budgets exist and if there are sufficient funds.'})
    }
    res.status(200).json({
        message: 'Budget transferred successfully',
        data: transferredBudget,
        availableAmount: TOTAL_AMOUNT,
    })
});

export default envelopesRouter;