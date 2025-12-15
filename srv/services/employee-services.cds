using mydb as db from '../../db/schema';

service EmployeeService @(path: '/employee'){
      // Core entities
    entity Employee                  as projection on db.Employee;
    entity Department                as projection on db.Department;

    // ───── Employee functions ─────
    function getEmployeeDetails( employeeID : Integer )
        returns Employee;

    function getEmployeeDepartment( employeeID : Integer )
        returns String;

    function getEmployees()
        returns many Employee;

    function getEmployeesByDepartment( departmentID : Integer )
        returns many Employee;

    function getManagers()
        returns many Employee;

    function getEmployeesUnderManager( managerID : Integer )
        returns many Employee;

    // ───── Employee actions (change data) ─────
    action addEmployee(
        employeeID  : Integer,
        Name        : String,
        DepartmentID: Integer,
        ManagerID   : Integer
    ) returns Employee;

    action updateEmployee(
        employeeID  : Integer,
        Name        : String,
        DepartmentID: Integer,
        ManagerID   : Integer
    ) returns Employee;
    
    action deleteEmployee(
        employeeID  : Integer
    ) returns String;

//     // ───── Department functions ─────
//     function getDepartmentDetails( departmentID : Integer )
//         returns Department;

//     function getDepartments()
//         returns many Department;

//     function getDepartmentEmployees( departmentID : Integer )
//         returns many Employee;

//     function getDepartmentManager( departmentID : Integer )
//         returns Employee;

//    // ───── Department actions (change data) ─────
//     action addDepartment(
//          DepartmentID   : Integer,
//          DepartmentName : String,
//          ManagerID      : Integer
//     ) returns Department;

//     action updateDepartment(
//          DepartmentID   : Integer,
//          DepartmentName : String,
//          ManagerID      : Integer
//     ) returns Department;

//     action deleteDepartment(
//          DepartmentID   : Integer
//     ) returns String;
    
}

service DepartmentService @(path: '/department'){
    entity Department                as projection on db.Department;
    entity Employee                  as projection on db.Employee;

     // ───── Department functions ─────
    function getDepartmentDetails( departmentID : Integer )
        returns Department;

    function getDepartments()
        returns many Department;

    function getDepartmentEmployees( departmentID : Integer )
        returns many Employee;

    function getDepartmentManager( departmentID : Integer )
        returns Employee;

   // ───── Department actions (change data) ─────
    action addDepartment(
         DepartmentID   : Integer,
         DepartmentName : String,
         ManagerID      : Integer
    ) returns Department;

    action updateDepartment(
         DepartmentID   : Integer,
         DepartmentName : String,
         ManagerID      : Integer
    ) returns Department;

    action deleteDepartment(
         DepartmentID   : Integer
    ) returns String;
    
}
//function GET
//action  POST/PUT/PATCH