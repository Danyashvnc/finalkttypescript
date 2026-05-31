import { UnitFactory, randomInt } from "./UnitFactory";
import { FireWarrior, FireWizard, FireArcher } from "../units/FireUnits";

export class FireFactory extends UnitFactory {
  createWarrior(): FireWarrior {
    return new FireWarrior(randomInt(10, 25), randomInt(5, 15));
  }
  createWizard(): FireWizard {
    return new FireWizard(randomInt(8, 20), randomInt(8, 18));
  }
  createArcher(): FireArcher {
    return new FireArcher(randomInt(6, 18), randomInt(4, 12));
  }
}
