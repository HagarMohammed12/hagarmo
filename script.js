const tests = [
 { name: "Blood Sugar (Fasting)", min: 70, max: 100 },
 { name: "Blood Sugar (Random)", min: 70, max: 140 },
 { name: "Cholesterol", min: 120, max: 200 },
 { name: "HDL", min: 40, max: 60 },
 { name: "LDL", min: 0, max: 130 },
 { name: "Triglycerides", min: 0, max: 150 },
 { name: "Hemoglobin", min: 12, max: 16 },
 { name: "WBC", min: 4, max: 10 },
 { name: "RBC", min: 4.2, max: 5.4 },
 { name: "Platelets", min: 150, max: 450 }
];

const tableBody = document.getElementById("tableBody");

// Build table
tests.forEach((test, index) => {
 const row = document.createElement("tr");

 row.innerHTML = `
 <td>${test.name}</td>
 <td>${test.min} - ${test.max}</td>
 <td><input type="number" id="result-${index}" /></td>
 <td id="status-${index}">---</td>
 `;

 tableBody.appendChild(row);
});

// Check results
document.getElementById("checkBtn").addEventListener("click", () => {
 tests.forEach((test, index) => {
 const input = document.getElementById(`result-${index}`);
 const statusCell = document.getElementById(`status-${index}`);
 const value = parseFloat(input.value);

 if (isNaN(value)) {
 statusCell.textContent = "---";
 statusCell.style.background = "";
 statusCell.style.color = "";
 return;
 }

 if (value < test.min) {
 statusCell.textContent = "Low";
 statusCell.style.background = "hashtag#FBC02D";
 statusCell.style.color = "#000";
 } else if (value > test.max) {
 statusCell.textContent = "High";
 statusCell.style.background = "hashtag#E53935";
 statusCell.style.color = "hashtag#fff";
 } else {
 statusCell.textContent = "Normal";
 statusCell.style.background = "hashtag#4CAF50";
 statusCell.style.color = "hashtag#fff";
 }
 });
});
