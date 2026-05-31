import { UnitFactory, randomInt } from "./UnitFactory";
import { FrostWarrior, FrostWizard, FrostArcher } from "../units/FrostUnits";

export class FrostFactory extends UnitFactory {
  createWarrior(): FrostWarrior {
    return new FrostWarrior(randomInt(10, 25), randomInt(10, 40));
  }
  createWizard(): FrostWizard {
    return new FrostWizard(randomInt(8, 20), randomInt(20, 60));
  }
  createArcher(): FrostArcher {
    return new FrostArcher(randomInt(6, 18), randomInt(10, 30));
  }
}
