import { Warrior } from "./Warrior";
import { Wizard } from "./Wizard";
import { Archer } from "./Archer";

export class FireWarrior extends Warrior {
  constructor(baseDamage: number, public readonly fireDamage: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Огненный", ` с дополнительным уроном от огня ${this.fireDamage}`);
  }
}

export class FireWizard extends Wizard {
  constructor(baseDamage: number, public readonly fireDamage: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Огненный", ` с дополнительным уроном от огня ${this.fireDamage}`);
  }
}

export class FireArcher extends Archer {
  constructor(baseDamage: number, public readonly fireDamage: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Огненный", ` с дополнительным уроном от огня ${this.fireDamage}`);
  }
}
