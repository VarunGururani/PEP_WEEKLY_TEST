// 1. Find the div where we want to put our list
const container = document.getElementById('container');

// 2. Create the <ul> element
const studentList = document.createElement('ul');

// 3. Array of student data
const students = [
    { name: "Aisha", marks: 92 },
    { name: "Sofia", marks: 88 },
    { name: "Rahul", marks: 95 },
    { name: "Priya", marks: 84 }
];

// 4. Create <li> elements and append them to the list
students.forEach((student, index) => {
    const li = document.createElement('li');
    
    // Formatting: Student Name – Marks
    li.textContent = `${student.name} – ${student.marks}`;
    
    // 5. Applying background colors dynamically
    // We'll alternate colors for a "zebra stripe" effect
    li.style.backgroundColor = (index % 2 === 0) ? "#D1E8FF" : "#F0F0F0";
    
    // Adding some padding and margin so they aren't squished
    li.style.padding = "12px";
    li.style.margin = "8px 0";
    li.style.borderRadius = "8px";
    li.style.listStyleType = "none";
    li.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.1)";

    // Add this <li> to our <ul>
    studentList.appendChild(li);
});

// 6. Finally, add the completed <ul> to the webpage container
container.appendChild(studentList);

console.log("Student list successfully generated!");