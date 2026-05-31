import { Unit } from "./units/Unit";
import { UnitFactory, randomInt } from "./factories/UnitFactory";
import { FireFactory } from "./factories/FireFactory";
import { FrostFactory } from "./factories/FrostFactory";
import { PoisonFactory } from "./factories/PoisonFactory";

const factories: UnitFactory[] = [
  new FireFactory(),
  new FrostFactory(),
  new PoisonFactory(),
];

function createRandomUnit(): Unit {
  const factory = factories[randomInt(0, factories.length - 1)];
  switch (randomInt(0, 2)) {
    case 0:
      return factory.createWarrior();
    case 1:
      return factory.createWizard();
    default:
      return factory.createArcher();
  }
}

console.log("=== 10 случайных юнитов ===\n");
for (let i = 1; i <= 10; i++) {
  const unit = createRandomUnit();
  console.log(`${i}. ${unit.getDescription()}`);
}
