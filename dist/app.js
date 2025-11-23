"use strict";
// Asosiy logika
Object.defineProperty(exports, "__esModule", { value: true });
exports.runApp = runApp;
const singleton_1 = require("./patterns/singleton");
const strategy_1 = require("./patterns/strategy");
const command_1 = require("./patterns/command");
const factory_1 = require("./patterns/factory");
const prototype_1 = require("./patterns/prototype");
function runApp() {
    console.log("🔢 Zikr Counter Application Started...\n");
}
const counter = singleton_1.ZikrCounter.getInstance();
// Strategy 1 - oddiy sanash
counter.setStrategy(new strategy_1.SimpleCountStrategy());
// Factory orqali zikr qo'shamiz
const zikr = factory_1.ZikrFactory.create("Alhamdulillah");
console.log(`Zikr: ${zikr.name} - ${zikr.description}`);
// Command orqali zikr qo'shish
const addCommand = new command_1.AddZikrCommand(counter);
addCommand.execute();
addCommand.execute();
addCommand.execute();
addCommand.execute();
console.log(`💹 Current Zikr Count: ${counter.getCount()}\n`);
// Strategy 2 - mukofotli sanash
counter.setStrategy(new strategy_1.RewardCountStrategy());
addCommand.execute();
addCommand.execute();
addCommand.execute();
console.log(`Current Reward Zikr Count: ${counter.getCount()}\n`);
// Prototype orqali klonlash
const nextDay = new prototype_1.ZikrPrototype(zikr.name, zikr.description).clone();
console.log(`Next Day Zikr: ${nextDay.name} - ${nextDay.description}`);
