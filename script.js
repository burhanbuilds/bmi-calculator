/* Elemente holen mit den du arbeitest */
const btnEl = document.getElementById("btn");
const bmiInputEl = document.getElementById("bmi-result");
const weightConditionEl = document.getElementById("weight-condition");

function calculateBMI() {
  const heightValue = Number(document.getElementById("height").value / 100);
  const weightValue = Number(document.getElementById("weight").value);

  const bmiValue = weightValue / (heightValue * heightValue);
  bmiInputEl.value = Math.round(bmiValue * 100) / 100;

  if (bmiValue < 18.5) {
    weightConditionEl.textContent = "Underweight. ";
  } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
    weightConditionEl.textContent = "Normal Weight";
  } else if (bmiValue >= 25 && bmiValue <= 29.9) {
    weightConditionEl.textContent = "Overweight";
  } else if (bmiValue >= 30) {
    weightConditionEl.textContent = "Obesity";
  }
}

btnEl.addEventListener("click", calculateBMI);
