export abstract class Unit {
  constructor(public readonly baseDamage: number) {}

  protected abstract readonly unitName: string;

  abstract getDescription(): string;

  protected describe(prefix: string, extra: string): string {
    return `${prefix} ${this.unitName}, базовый урон ${this.baseDamage}${extra}`;
  }
}
