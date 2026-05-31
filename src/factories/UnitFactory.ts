import { Unit } from "../units/Unit";

export abstract class UnitFactory {
  abstract createWarrior(): Unit;
  abstract createWizard(): Unit;
  abstract createArcher(): Unit;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
