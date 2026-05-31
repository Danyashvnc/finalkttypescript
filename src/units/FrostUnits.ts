import { Warrior } from "./Warrior";
import { Wizard } from "./Wizard";
import { Archer } from "./Archer";

export class FrostWarrior extends Warrior {
  constructor(baseDamage: number, public readonly slowdown: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Морозный", ` с замедлением цели на ${this.slowdown}%`);
  }
}

export class FrostWizard extends Wizard {
  constructor(baseDamage: number, public readonly slowdown: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Морозный", ` с замедлением цели на ${this.slowdown}%`);
  }
}

export class FrostArcher extends Archer {
  constructor(baseDamage: number, public readonly slowdown: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Морозный", ` с замедлением цели на ${this.slowdown}%`);
  }
}
