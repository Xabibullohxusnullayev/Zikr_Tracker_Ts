// Uslub tanlash uchun strategiya naqshini amalga oshirish

export interface CountingStrategy{
    calculate(current: number): number
}

export class SimpleCountStrategy implements CountingStrategy{
    calculate(current: number): number {
        return current + 1
    }
}

export class RewardCountStrategy implements CountingStrategy{
    calculate(current: number): number {
        return current + 2
    }
}

