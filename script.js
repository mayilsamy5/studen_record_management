let staffList = JSON.parse(localStorage.getItem("staffList")) || [];

const form = document.getElementById("staffForm");
const table = document.getElementById("staffTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const staffId = document.getElementById("staffId").value;
    const department = document.getElementById("department").value;
    const salary = document.getElementById("salary").value;
    const index = document.getElementById("index").value;

    const staff = { name, staffId, department, salary };

    if (index === "") {
        staffList.push(staff);
    } else {
        staffList[index] = staff;
        document.getElementById("index").value = "";
    }

    localStorage.setItem("staffList", JSON.stringify(staffList));
    form.reset();
    displayStaff();
});

function displayStaff() {
    table.innerHTML = "";

    staffList.forEach((staff, index) => {
        table.innerHTML += `
            <tr>
                <td>${staff.name}</td>
                <td>${staff.staffId}</td>
                <td>${staff.department}</td>
                <td>${staff.salary}</td>
                <td>
                    <button class="action-btn edit" onclick="editStaff(${index})">Edit</button>
                    <button class="action-btn delete" onclick="deleteStaff(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editStaff(index) {
    const staff = staffList[index];
    document.getElementById("name").value = staff.name;
    document.getElementById("staffId").value = staff.staffId;
    document.getElementById("department").value = staff.department;
    document.getElementById("salary").value = staff.salary;
    document.getElementById("index").value = index;
}

function deleteStaff(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        staffList.splice(index, 1);
        localStorage.setItem("staffList", JSON.stringify(staffList));
        displayStaff();
    }
}

displayStaff();
