document.addEventListener("DOMContentLoaded", () => {
  const heightInput = document.getElementById("height");
  const weightInput = document.getElementById("weight");
  const calculateBtn = document.getElementById("calculateBtn");
  const resultValue = document.getElementById("resultValue");
  const bmiCategory = document.getElementById("bmiCategory");
  const calculatorContainer = document.querySelector(".calculator-container");

  function calculateBMI() {
    const height = parseFloat(heightInput.value) / 100; // cm to m
    const weight = parseFloat(weightInput.value);

    // Validate inputs
    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
      resultValue.textContent = "--";
      bmiCategory.textContent = "Please enter valid values";
      bmiCategory.style.color = "#f70000";
      return;
    }

    // Calculate BMI
    const bmi = weight / (height * height);

    resultValue.textContent = bmi.toFixed(1);

    // Determine BMI category
    let category, color;

    if (bmi < 18.5) {
      category = "Underweight";
      color = "#4a90e2";
    } else if (bmi < 25) {
      category = "Normal";
      color = "#2ed573";
    } else if (bmi < 30) {
      category = "Overweight";
      color = "#ffa502";
    } else {
      category = "Obese";
      color = "#ff4757";
    }

    // Display result
    bmiCategory.textContent = category;
    bmiCategory.style.color = color;
    resultValue.style.color = color;
  }

  calculateBtn.addEventListener("click", calculateBMI);

  calculatorContainer.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      calculateBMI();
    }
  });
});
