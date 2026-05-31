import { UnitFactory, randomInt } from "./UnitFactory";
import { PoisonWarrior, PoisonWizard, PoisonArcher } from "../units/PoisonUnits";

export class PoisonFactory extends UnitFactory {
  createWarrior(): PoisonWarrior {
    return new PoisonWarrior(randomInt(10, 25), randomInt(3, 10));
  }
  createWizard(): PoisonWizard {
    return new PoisonWizard(randomInt(8, 20), randomInt(5, 14));
  }
  createArcher(): PoisonArcher {
    return new PoisonArcher(randomInt(6, 18), randomInt(4, 11));
  }
}
