
export default class BaseCreature {
  constructor(name, baseAttack) {
    this._name = name;
    this._baseAttack = baseAttack;
    this._stoned = false;
  }
  
  get attack() {
    return this.calculateAttack(1); 
  }
  
  set stoned(value) {
    this._stoned = value;
  }
  
  get stoned() {
    return this._stoned;
  }
  
  calculateAttack(distance) {
    
    const linearReductionFactor = distance <= 5 ? 100 - ((distance - 1) * 10) : 60;
    let effectiveAttack = this._baseAttack * (linearReductionFactor / 100);
    
    if (this._stoned) {
      effectiveAttack -= Math.log2(distance) * 5;
    }

    return Math.round(Math.max(0, effectiveAttack)); 
  }
}