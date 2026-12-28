/*
 * У фітнес-клубі кожен учасник має картку з тарифом і кількістю відвідувань,
 * що лишились. Опиши тип картки й перевір за ним дані.
 * 1. Опиши тип Member з полями id (рядок, тільки для читання), name і plan
 *    (рядки), visitsLeft (число) і необовʼязковим полем trainer (рядок).
 * 2. Задай тип Member константам anna і jack. Редактор покаже помилку в даних
 *    одного з учасників: виправ значення так, щоб воно відповідало типу.
 */

// Тип Member тут
type Member = {
  readonly id: string;
  name: string;
  plan: string;
  visitsLeft: number;
  trainer?: string;
};

const anna: Member = {
  id: "m1",
  name: "Anna",
  plan: "Premium",
  visitsLeft: 12,
  trainer: "Max",
};

const jack: Member = {
  id: "m2",
  name: "Jack",
  plan: "Basic",
  visitsLeft: 8,
};

console.log(`${anna.name}: ${anna.plan}, visits left: ${anna.visitsLeft}`);
console.log(`${jack.name}: ${jack.plan}, visits left: ${jack.visitsLeft}`);
