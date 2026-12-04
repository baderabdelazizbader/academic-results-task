class Student {
    #name;
    #grades;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grades = [grade1, grade2, grade3];
        this.attendance = attendance;
    }

    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("يرجى إدخال اسم الطالب بشكل صحيح.");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    set grades(gradesArray) {
        this.#grades = gradesArray.map((grade, index) => {
            const num = Number(grade);
            if (isNaN(num) || num < 0 || num > 100) {
                throw new Error(`درجة المادة (${index + 1}) يجب أن تكون رقماً بين 0 و 100.`);
            }
            return num;
        });
    }

    get grades() {
        return [...this.#grades];
    }

    set attendance(value) {
        const num = Number(value);
        if (isNaN(num) || num < 0 || num > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0% و 100%.");
        }
        this.#attendance = num;
    }

    get attendance() {
        return this.#attendance;
    }

    getTotal() {
        return this.#grades.reduce((sum, g) => sum + g, 0);
    }

    getAverage() {
        return (this.getTotal() / this.#grades.length).toFixed(1);
    }

    evaluateStatus() {
        const avg = Number(this.getAverage());
        const minGrade = Math.min(...this.#grades);

        if (avg >= 50 && minGrade >= 50) {
            return { text: "ناجح", type: "pass" };
        }
        if (avg >= 45 && this.#attendance >= 75) {
            return { text: "ناجح بالرأفة", type: "mercy" };
        }
        return { text: "راسب", type: "fail" };
    }
}

const students = [];
const studentForm = document.getElementById("studentForm");
const studentsList = document.getElementById("studentsList");
const studentsCount = document.getElementById("studentsCount");
const alertBox = document.getElementById("alertBox");

studentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alertBox.classList.add("d-none");

    try {
        const student = new Student(
            document.getElementById("studentName").value,
            document.getElementById("grade1").value,
            document.getElementById("grade2").value,
            document.getElementById("grade3").value,
            document.getElementById("attendance").value
        );
        students.unshift(student);
        renderStudents();
        studentForm.reset();
    } catch (error) {
        alertBox.textContent = error.message;
        alertBox.classList.remove("d-none");
    }
});

function renderStudents() {
    studentsCount.textContent = `${students.length} طلاب`;

    if (students.length === 0) {
        studentsList.innerHTML = `
            <div class="empty-placeholder">
                <i class="bi bi-inbox fs-1 d-block mb-2" style="color: #00bbf9;"></i>
                <p class="m-0">لا توجد نتائج مضافة حتى الآن.</p>
            </div>`;
        return;
    }

    studentsList.innerHTML = students.map(student => {
        const status = student.evaluateStatus();
        const grades = student.grades;

        return `
            <div class="student-box ${status.type}">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div>
                        <h6 class="fw-bold mb-1 text-white">${student.name}</h6>
                        <small style="color: #cbd5e1;">
                            الحضور: <strong style="color: #00f5d4;">${student.attendance}%</strong> |
                            المتوسط: <strong style="color: #fee440;">${student.getAverage()}%</strong>
                        </small>
                    </div>
                    <span class="badge-state ${status.type}">${status.text}</span>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2 mt-3 pt-2" style="border-top: 1px solid rgba(255,255,255,0.1);">
                    <span class="sub-chip">المادة 1: ${grades[0]}</span>
                    <span class="sub-chip">المادة 2: ${grades[1]}</span>
                    <span class="sub-chip">المادة 3: ${grades[2]}</span>
                    <span class="sum-chip ms-auto">المجموع: ${student.getTotal()} / 300</span>
                </div>
            </div>
        `;
    }).join("");
}