// Asosiy logika

import { ZikrCounter } from "./patterns/singleton";
import { SimpleCountStrategy, RewardCountStrategy } from "./patterns/strategy";
import { AddZikrCommand } from "./patterns/command";
import { ZikrFactory } from "./patterns/factory";
import { ZikrPrototype } from "./patterns/prototype";

export function runApp(){
    console.log("🔢 Zikr Counter Application Started...\n");
}
const counter = ZikrCounter.getInstance()
// Strategy 1 - oddiy sanash
counter.setStrategy(new SimpleCountStrategy())

// Factory orqali zikr qo'shamiz
const zikr = ZikrFactory.create("Alhamdulillah")
console.log(`Zikr: ${zikr.name} - ${zikr.description}`);

// Command orqali zikr qo'shish
const addCommand = new AddZikrCommand(counter)
addCommand.execute()
addCommand.execute()
addCommand.execute()
addCommand.execute()
console.log(`💹 Current Zikr Count: ${counter.getCount()}\n`);

// Strategy 2 - mukofotli sanash
counter.setStrategy(new RewardCountStrategy())
addCommand.execute()
addCommand.execute()
addCommand.execute()
console.log(`Current Reward Zikr Count: ${counter.getCount()}\n`);

// Prototype orqali klonlash
const nextDay = new ZikrPrototype(zikr.name, zikr.description).clone()
console.log(`Next Day Zikr: ${nextDay.name} - ${nextDay.description}`);




