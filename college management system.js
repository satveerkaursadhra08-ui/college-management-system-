
function getData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function showSection(id) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const roll = document.getElementById("studentRoll").value.trim();
    const course = document.getElementById("studentCourse").value.trim();
    const email = document.getElementById("studentEmail").value.trim();

    if (!name || !roll || !course || !email) {
        alert("Please fill all fields");
        return;
    }

    const students = getData("students");

    if (students.some(s => s.roll.toLowerCase() === roll.toLowerCase())) {
        alert("Roll number already exists");
        return;
    }

    students.push({ name, roll, course, email });
    saveData("students", students);

    ["studentName", "studentRoll", "studentCourse", "studentEmail"]
        .forEach(id => document.getElementById(id).value = "");

    renderAll();
}

function renderStudents() {
    const search = document.getElementById("studentSearch").value.toLowerCase();

    const students = getData("students").filter(s =>
        [s.name, s.roll, s.course, s.email]
            .some(value => value.toLowerCase().includes(search))
    );

    document.getElementById("studentTable").innerHTML =
        students.map(s => `
            <tr>
                <td>${escapeHTML(s.name)}</td>
                <td>${escapeHTML(s.roll)}</td>
                <td>${escapeHTML(s.course)}</td>
                <td>${escapeHTML(s.email)}</td>
                <td><button class="delete" onclick="deleteStudent('${encodeURIComponent(s.roll)}')">Delete</button></td>
            </tr>
        `).join("");
}

function deleteStudent(encodedRoll) {
    const roll = decodeURIComponent(encodedRoll);

    if (!confirm("Delete this student?")) return;

    const students = getData("students").filter(s => s.roll !== roll);
    saveData("students", students);
    renderAll();
}

function addFaculty() {
    const name = document.getElementById("facultyName").value.trim();
    const dept = document.getElementById("facultyDept").value.trim();
    const email = document.getElementById("facultyEmail").value.trim();

    if (!name || !dept || !email) {
        alert("Please fill all fields");
        return;
    }

    const data = getData("faculty");
    data.push({ name, dept, email });
    saveData("faculty", data);

    ["facultyName", "facultyDept", "facultyEmail"]
        .forEach(id => document.getElementById(id).value = "");

    renderAll();
}

function addCourse() {
    const name = document.getElementById("courseName").value.trim();
    const code = document.getElementById("courseCode").value.trim();
    const duration = document.getElementById("courseDuration").value.trim();

    if (!name || !code || !duration) {
        alert("Please fill all fields");
        return;
    }

    const data = getData("courses");
    data.push({ name, code, duration });
    saveData("courses", data);

    ["courseName", "courseCode", "courseDuration"]
        .forEach(id => document.getElementById(id).value = "");

    renderAll();
}

function addAttendance() {
    const roll = document.getElementById("attRoll").value.trim();
    const date = document.getElementById("attDate").value;
    const status = document.getElementById("attStatus").value;

    if (!roll || !date) {
        alert("Please enter roll number and date");
        return;
    }

    const data = getData("attendance");
    data.push({ roll, date, status });
    saveData("attendance", data);

    document.getElementById("attRoll").value = "";
    document.getElementById("attDate").value = "";

    renderAll();
}

function addFee() {
    const roll = document.getElementById("feeRoll").value.trim();
    const amount = document.getElementById("feeAmount").value;
    const status = document.getElementById("feeStatus").value;

    if (!roll || amount === "" || Number(amount) < 0) {
        alert("Enter valid roll number and fee amount");
        return;
    }

    const data = getData("fees");
    data.push({ roll, amount, status });
    saveData("fees", data);

    document.getElementById("feeRoll").value = "";
    document.getElementById("feeAmount").value = "";

    renderAll();
}

function addNotice() {
    const text = document.getElementById("noticeText").value.trim();

    if (!text) {
        alert("Please write a notice");
        return;
    }

    const data = getData("notices");
    data.push(text);
    saveData("notices", data);

    document.getElementById("noticeText").value = "";
    renderAll();
}

function deleteItem(key, index) {
    if (!confirm("Are you sure you want to delete this record?")) return;

    const data = getData(key);
    data.splice(index, 1);
    saveData(key, data);
    renderAll();
}

function renderTable(key, elementId, fields) {
    const data = getData(key);

    document.getElementById(elementId).innerHTML =
        data.map((item, index) => `
            <tr>
                ${fields.map(field => `<td>${escapeHTML(item[field])}</td>`).join("")}
                <td><button class="delete" onclick="deleteItem('${key}', ${index})">Delete</button></td>
            </tr>
        `).join("");
}

function renderNotices() {
    const notices = getData("notices");

    document.getElementById("noticeList").innerHTML =
        notices.map((notice, index) => `
            <div class="notice">
                ${escapeHTML(notice)}
                <button class="delete" onclick="deleteItem('notices', ${index})">Delete</button>
            </div>
        `).join("");
}

function renderAll() {
    renderStudents();

    renderTable("faculty", "facultyTable", ["name", "dept", "email"]);
    renderTable("courses", "courseTable", ["name", "code", "duration"]);
    renderTable("attendance", "attendanceTable", ["roll", "date", "status"]);
    renderTable("fees", "feesTable", ["roll", "amount", "status"]);

    renderNotices();

    document.getElementById("studentCount").textContent = getData("students").length;
    document.getElementById("facultyCount").textContent = getData("faculty").length;
    document.getElementById("courseCount").textContent = getData("courses").length;
}

renderAll();


