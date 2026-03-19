export interface MathQuestion {
  text: string;
  answer: number;
}

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateQuestion = (
  operations: string[],
  difficulty: "easy" | "medium" | "hard" | null
): MathQuestion => {
  const ops = operations.length > 0 ? operations : ["addition"];
  const diff = difficulty || "easy";

  const operation = ops[Math.floor(Math.random() * ops.length)];

  let min = 1;
  let max = 10;

  if (diff === "medium") {
    min = 10;
    max = 50;
  } else if (diff === "hard") {
    min = 20;
    max = 100;
  }

  let num1 = getRandomInt(min, max);
  let num2 = getRandomInt(min, max);

  switch (operation) {
    case "addition":
      return { text: `${num1} + ${num2} = ?`, answer: num1 + num2 };

    case "subtraction":
      if (num1 < num2) [num1, num2] = [num2, num1];
      return { text: `${num1} - ${num2} = ?`, answer: num1 - num2 };

    case "multiplication":
      const multMax = diff === "easy" ? 9 : diff === "medium" ? 12 : 20;
      num1 = getRandomInt(2, multMax);
      num2 = getRandomInt(2, multMax);
      return { text: `${num1} × ${num2} = ?`, answer: num1 * num2 };

    case "division":
      const divAnswer = getRandomInt(2, diff === "easy" ? 9 : 15);
      num2 = getRandomInt(2, diff === "easy" ? 9 : 12);
      num1 = divAnswer * num2;
      return { text: `${num1} ÷ ${num2} = ?`, answer: divAnswer };

    default:
      return { text: `${num1} + ${num2} = ?`, answer: num1 + num2 };
  }
};
