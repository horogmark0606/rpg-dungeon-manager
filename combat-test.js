function calculateDamage(attacker, defender) {
  const baseDamage = attacker.attack;
  const defense = defender.defense;
  const reducedDefense = Math.floor(defense / 2);
  const damage = baseDamage - reducedDefense;

  return damage > 0 ? damage : 1;
}

function attack(attacker, defender) {
  const damage = calculateDamage(attacker, defender);
  const newHP = Math.max(0, defender.hp - damage);
  defender.hp = newHP;

  return damage;
}

function isDefeated(defender) {
  return defender.hp === 0;
}

function performCombatRound(hero, enemy) {
  const heroDamage = attack(hero, enemy);

  if (isDefeated(enemy)) {
    return {
      heroDamage: heroDamage,
      enemyDamage: 0,
      enemyDefeated: true,
      heroDefeated: false,
    };
  }

  const enemyDamage = attack(enemy, hero);

  return {
    heroDamage: heroDamage,
    enemyDamage: enemyDamage,
    enemyDefeated: false,
    heroDefeated: isDefeated(hero),
  };
}

const testHero = {
  name: "Arthas",
  hp: 30,
  attack: 10,
  defense: 6,
};

const testEnemy = {
  name: "Goblin",
  hp: 20,
  attack: 8,
  defense: 4,
};

const roundResult = performCombatRound(testHero, testEnemy);

console.log("Combat round result:", roundResult);
console.log("Hero remaining HP:", testHero.hp);
console.log("Enemy remaining HP:", testEnemy.hp);
