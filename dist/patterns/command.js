"use strict";
// Command - buyruqlar orqali boshqarish  naqshi
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddZikrCommand = void 0;
class AddZikrCommand {
    constructor(counter) {
        this.counter = counter;
    }
    execute() {
        this.counter.addZikr();
    }
    undo() {
        console.log("Oxirgi zikr bekor qilindi!");
    }
}
exports.AddZikrCommand = AddZikrCommand;
