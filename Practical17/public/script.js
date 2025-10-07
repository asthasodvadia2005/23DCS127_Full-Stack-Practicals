const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

async function fetchStudents() {
  const res = await fetch("/api/students");
  const data = await res.json();
  table.innerHTML = data
    .map(
      (s) => `
      <tr>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td>${s.course}</td>
        <td>
          <button onclick="editStudent('${s._id}','${s.name}','${s.email}','${s.phone}','${s.course}')">Edit</button>
          <button onclick="deleteStudent('${s._id}')">Delete</button>
        </td>
      </tr>`
    )
    .join("");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const student = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    course: form.course.value,
  };
  const id = form.studentId.value;

  if (id) {
    await fetch(`/api/students/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
  } else {
    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
  }

  form.reset();
  form.studentId.value = "";
  fetchStudents();
});

function editStudent(id, name, email, phone, course) {
  form.studentId.value = id;
  form.name.value = name;
  form.email.value = email;
  form.phone.value = phone;
  form.course.value = course;
}

async function deleteStudent(id) {
  await fetch(`/api/students/${id}`, { method: "DELETE" });
  fetchStudents();
}

fetchStudents();
