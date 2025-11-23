// Asosiy logika
import { ZikrCounter } from "./singleton";
import { SimpleCountStrategy, RewardCountStrategy } from "./strategy";
import { AddZikrCommand } from "./command";
import { ZikrFactory } from "./factory";
import { ZikrPrototype } from "./prototype";
export function runApp() {
    console.log("🔢Zikr Counter Application Started...\n");
}
const counter = ZikrCounter.getInstance();
// Strategy 1 - oddiy sanash
counter.setStrategy(new SimpleCountStrategy());
// Factory orqali zikr qo'shamiz
const zikr = ZikrFactory.create("subhanalloh");
console.log(`Zikr: ${zikr.name} - ${zikr.description}`);
// Command orqali zikr qo'shish
const addCommand = new AddZikrCommand(counter);
addCommand.execute();
addCommand.execute();
addCommand.execute();
console.log(`💹Current Zikr Count: ${counter.getCount()}\n`);
// Strategy 2 - mukofotli sanash
counter.setStrategy(new RewardCountStrategy());
addCommand.execute();
console.log(`Current Reward Zikr Count: ${counter.getCount()}\n`);
// Prototype orqali klonlash
const nextDay = new ZikrPrototype(zikr.name, zikr.description).clone();
console.log(`Next Day Zikr: ${nextDay.name} - ${nextDay.description}`);
console.log("✅Zikr Counter Application Finished.");
//# sourceMappingURL=app.js.map