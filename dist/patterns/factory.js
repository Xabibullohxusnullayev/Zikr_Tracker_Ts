"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZikrFactory = void 0;
class ZikrFactory {
    static create(type) {
        switch (type) {
            case "Subhanalloh":
                return { name: "Subhanalloh", description: "Allohni poklab yod et!" };
            case "Alhamdulillah":
                return { name: "Alhamdulillah", description: "Allohga hamd bo'lsin!" };
            case "Allohu Akbar":
                return { name: "Allohu Akbar", description: "Alloh eng ulug'dir!" };
            case "Laa ilaha illalloh":
                return { name: "Laa ilaha illalloh", description: "Allohdan o'zga iloh yo'qdur!" };
            default:
                throw new Error("Bunday zikr mavjud emas yoki noma'lum turi kiritildi.");
        }
    }
}
exports.ZikrFactory = ZikrFactory;
