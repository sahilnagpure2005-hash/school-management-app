// LOGIN
function login() {
  if (
    document.getElementById("username").value === "admin" &&
    document.getElementById("password").value === "admin123"
  ) {
    localStorage.setItem("loggedIn", "true");
    showApp();
  } else {
    alert("Wrong login");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  location.reload();
}

function showApp() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("app").style.display = "block";
}

if (localStorage.getItem("loggedIn")) showApp();

// DATA
let students = JSON.parse(localStorage.getItem("students")) || [];
let teachers = JSON.parse(localStorage.getItem("teachers")) || [];

render();

// STUDENTS
function addStudent() {
  const name = sname.value;
  const cls = sclass.value;
  if (!name || !cls) return alert("Fill all");
  students.push({ name, cls });
  localStorage.setItem("students", JSON.stringify(students));
  sname.value = sclass.value = "";
  render();
}

function renderStudents(list = students) {
  studentList.innerHTML = "";
  list.forEach(s => {
    studentList.innerHTML += `<p>${s.name} - Class ${s.cls}</p>`;
  });
}

// CLASS FILTER
function filterByClass() {
  const val = classFilter.value;
  if (!val) return renderStudents();
  renderStudents(students.filter(s => s.cls === val));
}

// TEACHERS
function addTeacher() {
  const name = tname.value;
  const sub = tsubject.value;
  if (!name || !sub) return alert("Fill all");
  teachers.push({ name, sub });
  localStorage.setItem("teachers", JSON.stringify(teachers));
  tname.value = tsubject.value = "";
  render();
}

function renderTeachers() {
  teacherList.innerHTML = "";
  teachers.forEach(t => {
    teacherList.innerHTML += `<p>${t.name} - ${t.sub}</p>`;
  });
}

// MAIN RENDER
function render() {
  renderStudents();
  renderTeachers();

  totalStudents.innerText = students.length;
  totalTeachers.innerText = teachers.length;

  classFilter.innerHTML = `<option value="">All Classes</option>`;
  [...new Set(students.map(s => s.cls))].forEach(c => {
    classFilter.innerHTML += `<option>${c}</option>`;
  });
}
