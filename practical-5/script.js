// Initialize the array
let numbers = [15, 7, 29, 43, 12, 8, 34];

// Function to update the array display
function updateArrayDisplay() {
  const arrayContainer = document.getElementById("arrayContainer");
  const emptyMessage = document.getElementById("emptyMessage");

  // Clear the container
  arrayContainer.innerHTML = "";

  if (numbers.length === 0) {
    arrayContainer.innerHTML =
      '<p id="emptyMessage" style="color: #7f8c8d; width: 100%; text-align: center;">Array is empty. Add some numbers!</p>';
    return;
  }

  // Create elements for each number
  numbers.forEach((num, index) => {
    const element = document.createElement("div");
    element.className = "array-element";
    element.innerHTML = `
                    ${num}
                    <button onclick="removeElement(${index})">×</button>
                `;
    arrayContainer.appendChild(element);
  });
}

function removeElement(index) {
  numbers.splice(index, 1);
  updateArrayDisplay();
  clearResults();
}

//min max
function findMinMax() {
  if (numbers.length === 0) {
    alert("Array is empty. Add some numbers first!");
    return;
  }

  const min = numbers.reduce((acc, num) => Math.min(acc, num), numbers[0]);
  const max = numbers.reduce((acc, num) => Math.max(acc, num), numbers[0]);

  document.getElementById("minValue").textContent = `Min: ${min}`;
  document.getElementById("maxValue").textContent = `Max: ${max}`;
}

//clear results
function clearResults() {
  document.getElementById("minValue").textContent = "Min: -";
  document.getElementById("maxValue").textContent = "Max: -";
}

//reset
function resetArray() {
  numbers = [];
  updateArrayDisplay();
  clearResults();
}

function addNumber() {
  const input = document.getElementById("numberInput");
  const value = parseInt(input.value);

  if (isNaN(value)) {
    alert("Please enter a valid number!");
    return;
  }

  numbers.push(value);
  updateArrayDisplay();
  clearResults();
  input.value = "";
  input.focus();
}

//add a random
function addRandomNumber() {
  const randomNum = Math.floor(Math.random() * 100) + 1;
  numbers.push(randomNum);
  updateArrayDisplay();
  clearResults();
}

// Demonstration functions for array methods
function demonstratePush() {
  const randomNum = Math.floor(Math.random() * 50) + 1;
  numbers.push(randomNum);
  updateArrayDisplay();
  clearResults();
  alert(`Pushed ${randomNum} to the end of the array`);
}

function demonstratePop() {
  if (numbers.length === 0) {
    alert("Array is empty. Nothing to pop!");
    return;
  }

  const popped = numbers.pop();
  updateArrayDisplay();
  clearResults();
  alert(`Popped ${popped} from the end of the array`);
}

function demonstrateUnshift() {
  const randomNum = Math.floor(Math.random() * 50) + 1;
  numbers.unshift(randomNum);
  updateArrayDisplay();
  clearResults();
  alert(`Added ${randomNum} to the beginning of the array`);
}

function demonstrateShift() {
  if (numbers.length === 0) {
    alert("Array is empty. Nothing to shift!");
    return;
  }

  const shifted = numbers.shift();
  updateArrayDisplay();
  clearResults();
  alert(`Removed ${shifted} from the beginning of the array`);
}

function demonstrateSplice() {
  if (numbers.length < 3) {
    alert("Array needs at least 3 elements for this demonstration");
    return;
  }

  const randomNum = Math.floor(Math.random() * 100) + 1;
  numbers.splice(2, 0, randomNum); // Add at index 2, remove 0 elements
  updateArrayDisplay();
  clearResults();
  alert(`Added ${randomNum} at index 2 using splice()`);
}

function demonstrateSlice() {
  if (numbers.length < 4) {
    alert("Array needs at least 4 elements for this demonstration");
    return;
  }

  const sliced = numbers.slice(1, 4); // Elements from index 1 to 3
  alert(
    `Sliced elements from index 1 to 3: [${sliced.join(
      ", "
    )}]\nOriginal array remains unchanged.`
  );
}

function demonstrateMap() {
  if (numbers.length === 0) {
    alert("Array is empty. Nothing to map!");
    return;
  }

  const mapped = numbers.map((num) => num * 2);
  alert(
    `Original: [${numbers.join(", ")}]\nMapped (doubled): [${mapped.join(
      ", "
    )}]`
  );
}

function demonstrateFilter() {
  if (numbers.length === 0) {
    alert("Array is empty. Nothing to filter!");
    return;
  }

  const evens = numbers.filter((num) => num % 2 === 0);
  alert(
    `Original: [${numbers.join(", ")}]\nFiltered (even numbers): [${evens.join(
      ", "
    )}]`
  );
}

function demonstrateReduce() {
  if (numbers.length === 0) {
    alert("Array is empty. Nothing to reduce!");
    return;
  }

  const sum = numbers.reduce((acc, num) => acc + num, 0);
  alert(`Array: [${numbers.join(", ")}]\nSum of all elements: ${sum}`);
}

function demonstrateForEach() {
  if (numbers.length === 0) {
    alert("Array is empty. Nothing to iterate!");
    return;
  }

  let output = "Array elements:\n";
  numbers.forEach((num, index) => {
    output += `Index ${index}: ${num}\n`;
  });
  alert(output);
}

document.getElementById("addNumber").addEventListener("click", addNumber);
document
  .getElementById("generateRandom")
  .addEventListener("click", addRandomNumber);
document.getElementById("findMinMax").addEventListener("click", findMinMax);
document.getElementById("resetArray").addEventListener("click", resetArray);

document
  .getElementById("numberInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addNumber();
    }
  });

// Initialize the array display
updateArrayDisplay();
