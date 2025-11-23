import { ZikrCounter } from "./singleton";
export interface Command {
    execute(): void;
    undo(): void;
}
export declare class AddZikrCommand implements Command {
    private counter;
    constructor(counter: ZikrCounter);
    execute(): void;
    undo(): void;
}
//# sourceMappingURL=command.d.ts.map