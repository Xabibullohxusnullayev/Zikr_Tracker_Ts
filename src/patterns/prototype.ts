// prototype - obyektni clone qilish uchun ishlatiladi
import { type Zikr } from "./factory";

export class ZikrPrototype implements Zikr{
    constructor(
        public name: string,
        public description: string
    ){}

    clone(): ZikrPrototype{
        return new ZikrPrototype(this.name, this.description)
    }
}