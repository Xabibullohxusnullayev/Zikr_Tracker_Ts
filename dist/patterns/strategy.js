"use strict";
// Uslub tanlash uchun strategiya naqshini amalga oshirish
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardCountStrategy = exports.SimpleCountStrategy = void 0;
class SimpleCountStrategy {
    calculate(current) {
        return current + 1;
    }
}
exports.SimpleCountStrategy = SimpleCountStrategy;
class RewardCountStrategy {
    calculate(current) {
        return current + 2;
    }
}
exports.RewardCountStrategy = RewardCountStrategy;
