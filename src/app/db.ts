import {v4 as uuidv4} from 'uuid';
import type {CreateBudgetDto, ReturnBudgetDto} from "../types/index.types.js";

export let TOTAL_BUDGET = 0;
export let TOTAL_AMOUNT = 50000;
const envelopes: ReturnBudgetDto[] = [];

export const envelopeServices = {
    createBudget: (data: CreateBudgetDto): ReturnBudgetDto[] | null => {
        if (!data.title || !data.budget) {
            return null;
        }
        TOTAL_BUDGET += data.budget;
        TOTAL_AMOUNT -= data.budget;
        const newBudget: ReturnBudgetDto = {
            id: uuidv4(),
            title: data.title,
            budget: data.budget,
        }
        envelopes.push(newBudget);
        return envelopes;
    },
    getAllBudgets: (): ReturnBudgetDto[] => {
        return envelopes;
    },
    getBudgetById: (id: string): ReturnBudgetDto | null => {
        if (!id) return null;
        const budget = envelopes.find(envelope => envelope.id === id);
        if (!budget) {
            return null;
        }
        return budget;
    },
    updateBudget: (id: string, newBudget: CreateBudgetDto): ReturnBudgetDto | null => {
        if (!id || !newBudget) return null;
        const index = envelopes.findIndex(envelope => envelope.id === id);
        if (index === -1) {
            return null;
        }
        const oldBudget = envelopes[index];

        if(!oldBudget) {
            return null;
        }

        const budgetDifference = newBudget.budget - oldBudget.budget;
        if (budgetDifference > TOTAL_AMOUNT) {
                return null;
        }
        TOTAL_AMOUNT -= budgetDifference;
        TOTAL_BUDGET += budgetDifference;

        const updatedBudget: ReturnBudgetDto = {...oldBudget, ...newBudget};
        envelopes[index] = updatedBudget;
        return updatedBudget;
    },
    deleteBudget: (id: string): boolean | null => {
        if (!id) return null;
        const index = envelopes.findIndex(envelope => envelope.id === id);
        if (index === -1) {
            return null;
        }
        const deletedBudget = envelopes[index];
        if(!deletedBudget) {
            return null;
        }
        TOTAL_AMOUNT += deletedBudget.budget;
        TOTAL_BUDGET -= deletedBudget.budget;
        envelopes.splice(index, 1);
        return true;
    },
    transferBudget: (fromId: string, toId: string, amount: number): ReturnBudgetDto | null => {
        if(!fromId || !toId) return null;
        if(amount <= 0) return null;

        const fromIndex = envelopes.findIndex(envelope => envelope.id === fromId);
        const toIndex = envelopes.findIndex(envelope => envelope.id === toId);

        if(fromIndex === -1 || toIndex === -1) return null;
        const fromBudget = envelopes[fromIndex];
        const toBudget = envelopes[toIndex];
        if(!fromBudget || !toBudget) return null;

        if(amount > fromBudget.budget) {
            return null;
        }

        const budgetToTransfer = amount;
        fromBudget.budget -= amount;
        toBudget.budget += budgetToTransfer;

        return toBudget;
    }
}


