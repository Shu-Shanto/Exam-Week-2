// Get All Elements
const studentForm = document.getElementById('studentForm');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const gradeInput = document.getElementById('grade');
const studentTableBody = document.getElementById('studentTableBody');
const submitBtn = document.getElementById('submitBtn');
const editIndexInput = document.getElementById('editIndex');

let students = [];

// Display all students
function displayStudents() {
    studentTableBody.innerHTML = '';

    students.forEach((student, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.grade}</td>
        <td class="actions">
            <button class="edit-btn" title="update" onclick="editStudent(${index})">Edit</button>
            <button class="delete-btn" title="delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
        `;

        studentTableBody.appendChild(row);
    });
}

// Add or Update student
studentForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const grade = gradeInput.value.trim();

    if (!name || !age || !grade) return alert("All fields are required!");

    const editIndex = editIndexInput.value;

    if (editIndex === '') {
        // Add new student
        students.push({ name, age, grade });
    } else {
        // Update student
        students[editIndex] = { name, age, grade };
        editIndexInput.value = '';
        submitBtn.textContent = 'Add Student';
    }

    studentForm.reset();
    displayStudents();
});

// Edit student
function editStudent(index) {
    const student = students[index];
    nameInput.value = student.name;
    ageInput.value = student.age;
    gradeInput.value = student.grade;
    editIndexInput.value = index;
    submitBtn.textContent = 'Update Student';
}

// Delete student
function deleteStudent(index) {
    if (confirm('Are you sure you want to delete this student?')) {
        students.splice(index, 1);
        displayStudents();
    }
}

displayStudents();