"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZikrCounter = void 0;
const strategy_1 = require("./strategy");
class ZikrCounter {
    constructor() {
        this.count = 0;
        this.strategy = new strategy_1.SimpleCountStrategy();
    }
    static getInstance() {
        if (!ZikrCounter.instance) {
            ZikrCounter.instance = new ZikrCounter();
        }
        return ZikrCounter.instance;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    addZikr() {
        this.count = this.strategy.calculate(this.count);
    }
    getCount() {
        return this.count;
    }
    reset() {
        this.count = 0;
    }
}
exports.ZikrCounter = ZikrCounter;
// Tushunmasangiz chatgptdan so'rang
