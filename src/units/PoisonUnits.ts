import { Warrior } from "./Warrior";
import { Wizard } from "./Wizard";
import { Archer } from "./Archer";

export class PoisonWarrior extends Warrior {
  constructor(baseDamage: number, public readonly poisonDamage: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Ядовитый", ` с периодическим уроном от яда ${this.poisonDamage}`);
  }
}

export class PoisonWizard extends Wizard {
  constructor(baseDamage: number, public readonly poisonDamage: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Ядовитый", ` с периодическим уроном от яда ${this.poisonDamage}`);
  }
}

export class PoisonArcher extends Archer {
  constructor(baseDamage: number, public readonly poisonDamage: number) {
    super(baseDamage);
  }
  getDescription(): string {
    return this.describe("Ядовитый", ` с периодическим уроном от яда ${this.poisonDamage}`);
  }
}
