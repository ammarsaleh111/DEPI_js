// Create an array of 3 student objects
const students = [
  { studentName: "Yousef Tamer", id: 101, course: "Web Development" },
  { studentName: "Ziad ashraf", id: 102, course: "Web Development" },
  { studentName: "Ammar Ahmed", id: 103, course: "Web Development" },
];

// Select the container
const container = document.getElementById("students-container");

// Loop through each student and create a card
students.forEach(student => {
  // Create card div
  const card = document.createElement("div");
  card.className = "card";

  // Fill card with data
  card.innerHTML = `
    <h3>${student.studentName}</h3>
    <p><strong>ID:</strong> ${student.id}</p>
    <p><strong>Course:</strong> ${student.course}</p> 
  `;

  // Append to container
  container.appendChild(card);
});
