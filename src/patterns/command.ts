// Command - buyruqlar orqali boshqarish  naqshi

import { ZikrCounter } from "./singleton";

export interface Command{
    execute(): void;
    undo(): void
}

export class AddZikrCommand implements Command{
    constructor(private counter: ZikrCounter){}

    execute(): void {
        this.counter.addZikr()
    }
    undo(): void {
        console.log("Oxirgi zikr bekor qilindi!");
    }
}