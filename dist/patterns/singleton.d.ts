import type { CountingStrategy } from "./strategy";
export declare class ZikrCounter {
    private static instance;
    private count;
    private strategy;
    private constructor();
    static getInstance(): ZikrCounter;
    setStrategy(strategy: CountingStrategy): void;
    addZikr(): void;
    getCount(): number;
    reset(): void;
}
//# sourceMappingURL=singleton.d.ts.map