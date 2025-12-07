import Magician from "../Magician.js";
import Daemon from "../Daemon.js";
import BaseCreature from "../BaseCreature.js";

describe("BaseCreature", () => {

const cases_1 = [
  {description: "Ближайшая клетка", input: 1, output: 100},
  {description: "2-я клетка", input: 2, output: 90}, 
  {description: "3-я клетка", input: 3, output: 80}, 
  {description: "4-я клетка", input: 4, output: 70}, 
  {description: "5-я клетка", input: 5, output: 60}
];

const creature_1 = new BaseCreature("Test Creature", 100);

test.each(cases_1)( "Description: %s | Input: %s | Expected: %s", ({input, output}) => {
    expect(creature_1.calculateAttack(input)).toBe(output);
  });

const cases_2 = [
  {description: "log2(1)*5 = 0", input: 1, output: 100},
  {description: "log2(2)*5 ≈ 5", input: 2, output: 85}, 
  {description: "log2(3)*5 ≈ 7.9", input: 3, output: 72}, 
  {description: "log2(4)*5 = 1", input: 4, output: 60}, 
  {description: "log2(5)*5 ≈ 11.6", input: 5, output: 48}
];


const creature_2 = new BaseCreature("Stoned Creature", 100);
creature_2.stoned = true;

test.each(cases_2)( "Description: %s | Input: %s | Expected: %s", ({input, output}) => {
    expect(creature_2.calculateAttack(input)).toBeCloseTo(output);
  });

 
  test("Setting and getting stoned state", () => {
    const creature = new BaseCreature("Creature", 100);
    expect(creature.stoned).toBe(false);
    creature.stoned = true;
    expect(creature.stoned).toBe(true);
  });
});

describe("Magician", () => {
  test("Inheritance works properly", () => {
    const magician = new Magician("Merlin", 100);
    expect(magician instanceof BaseCreature).toBe(true);
    expect(magician.attack).toBe(100); 
  });
});

describe("Daemon", () => {
  test("Inheritance works properly", () => {
    const daemon = new Daemon("Azazel", 100);
    expect(daemon instanceof BaseCreature).toBe(true);
    expect(daemon.attack).toBe(100); 
  });
});