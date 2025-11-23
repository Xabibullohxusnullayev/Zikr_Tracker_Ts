"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZikrPrototype = void 0;
class ZikrPrototype {
    constructor(name, description) {
        this.name = name;
        this.description = description;
    }
    clone() {
        return new ZikrPrototype(this.name, this.description);
    }
}
exports.ZikrPrototype = ZikrPrototype;
