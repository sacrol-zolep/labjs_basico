// Employye management

const employees = [
  { id: 1, name: "John Doe", age: 30, department: "IT", salary: 50000 },
  { id: 2, name: "Alice Smith", age: 28, department: "HR", salary: 45000 },
  { id: 3, name: "Bob Johnson", age: 35, department: "Finance", salary: 60000 },
];

function displayEmployees() {
  const totalEmployees = employees
    .map(
      (emp) =>
        `<p>${emp.id}: ${emp.name} - ${emp.department} - ${emp.salary}</p>`
    )
    .join("");
  document.getElementById("employeesDetails").innerHTML = totalEmployees;
}

function calculateTotalSalaries() {
  const totalSalaries = employees.reduce(
    (acc, employee) => acc + employee.salary,
    0
  );
  alert(`Total Salaries: ${totalSalaries}`);
}
function displayHREmployees() {
  const hrEmployees = employees.filter(
    (employee) => employee.department === "HR"
  );
  const hrEmployeesDisplay = hrEmployees
    .map(
      (emp, index) =>
        `<p>${emp.id}: ${emp.name} - ${emp.department} - ${emp.salary}</p>`
    )
    .join("");
  document.getElementById("employeesDetails").innerHTML = hrEmployeesDisplay;
}

function findEmployeeById(employeeId) {
  const foundEmp = employees.find((emp) => emp.id === employeeId);
  if (foundEmp) {
    document.getElementById(
      "employeesDetails"
    ).innerHTML = `<p>${foundEmp.id}: ${foundEmp.name} - ${foundEmp.department} - ${foundEmp.salary}</p>`;
  } else {
    document.getElementById("employeesDetails").innerHTML =
      "no employee has been found with this ID";
  }
}
