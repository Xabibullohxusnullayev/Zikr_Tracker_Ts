// singleton - yagona global hisoblagich - strategy'ni singletonda qo'llash
import type { CountingStrategy } from "./strategy";
import { SimpleCountStrategy } from "./strategy";

export class ZikrCounter{
    private static instance: ZikrCounter;
    private count: number = 0;
    private strategy: CountingStrategy = new SimpleCountStrategy();

    private constructor(){}

    public static getInstance(): ZikrCounter{
        if(!ZikrCounter.instance){
            ZikrCounter.instance = new ZikrCounter()
        }
        return ZikrCounter.instance
    }
    setStrategy(strategy: CountingStrategy){
        this.strategy = strategy
    }

    addZikr(){
        this.count = this.strategy.calculate(this.count)
    }
    getCount(): number{
        return this.count
    }
    reset(){
        this.count = 0
    }
}


// Tushunmasangiz chatgptdan so'rang