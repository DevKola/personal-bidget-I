// Create Request
export interface CreateBudgetDto {
    title: string;
    budget: number
}

export interface UpdateBudgetDto {
    id: string;
    title: string;
    budget: number
}

export interface ReturnBudgetDto  {
    id: string
    title: string;
    budget: number
}