let score = 0;
let q1 = prompt("Q1: What is 2 + 2?\n1) 3\n2) 4\n3) 5");
switch (q1) {
  case "2":
    score++;
    break;
  default:
    break;
}
let q2 = prompt("Q2: Which planet is known as the Red Planet?\n1) Mars\n2) Earth\n3) Venus");
switch (q2) {
  case "1":
    score++;
    break;
  default:
    break;
}

let q3 = prompt("Q3: What is the capital of France?\n1) Berlin\n2) Paris\n3) Rome");
switch (q3) {
  case "2":
    score++;
    break;
  default:
    break;
}

alert("Your Final Score: " + score + "/3");
