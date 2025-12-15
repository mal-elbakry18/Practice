const cds = require('@sap/cds')

const handlers = require("../handlers/employee-handlers.js");

module.exports = cds.service.impl(async function () {

  // Employee functions
  this.on("getEmployeeDetails", (req) => handlers.getEmployeeDetails(req));
  this.on("getEmployees", (req) => handlers.getEmployees(req));
  this.on("getEmployeeDepartment", (req) => handlers.getEmployeeDepartment(req));
  this.on("getEmployeeByDepartment", (req) => handlers.getEmployeeByDepartment(req));
  this.on("getManagers", (req) => handlers.getManagers(req));
  this.on("getEmployeeUnderManager", (req) => handlers.getEmployeeUnderManager(req));

  // Employee actions
  this.on("addEmployee", (req) => handlers.addEmployee(req));
  this.on("updateEmployee", (req) => handlers.updateEmployee(req));
  this.on("deleteEmployee", (req) => handlers.deleteEmployee(req));

  // Department functions
  this.on("getDepartmentDetails", (req) => handlers.getDepartmentDetails(req));
  this.on("getDepartments", (req) => handlers.getDepartments(req));
  this.on("getDepartmentEmployees", (req) => handlers.getDepartmentEmployees(req));
  this.on("getDepartmentManagers", (req) => handlers.getDepartmentManagers(req));

  // Department actions
  this.on("addDepartment", (req) => handlers.addDepartment(req));
  this.on("updateDepartment", (req) => handlers.updateDepartment(req));
  this.on("deleteDepartment", (req) => handlers.deleteDepartment(req));

});

// ////////////////////////////////////////////////
// // Employee service implementation

// module.exports= cds.service.impl(async function () {
   
//     // Employee Service --> Functions
//     this.on('getEmployeeDetails', async (req) => {
//         const {employeeID} = req.data;
//         return getEmployeeDetails(employeeID);
//     });
//     this.on('getEmployees', async (req) => {
//         return getEmployees();
//     });
//     this.on('getEmployeeDepartment', async (req) => {
//         const { employeeID } = req.data;
//         return getEmployeeDepartment(employeeID);
//     });
//     this.on('getEmployeeByDepartment', async (req) => {
//        const { DepartmentID } = req.data;
//        return getEmployeeByDepartment(DepartmentID);
//     });
//     this.on('getManagers', async () => {
//         return getManagers();
//     });
//     this.on('getEmployeeUnderManager', async (req) => {
//         const { ManagerID } = req.data;
//         return getEmployeeUnderManager(ManagerID);
//     });

//     //TODO: ADD EMPLOYEE CONNECTION WITH ON-BOARDING SERVICE
    
//     //Employee Service --> Actions
//     this.on('addEmployee', async (req) => {
//         return addEmployee(req.data);
//     });
//     this.on('updateEmployee', async (req) => {
//         const { employeeID, Name, DepartmentID, ManagerID } = req.data;
//        // const { Employee } = cds.entities('mydb');
//         return updateEmployee(employeeID, Name, DepartmentID, ManagerID);
//     });
//     this.on('deleteEmployee', async (req) => {
//         const { employeeID } = req.data;    
//         return deleteEmployee(employeeID);
//     });

//     //Department Service --> Functions
//     this.on('getDepartmentDetails', async (req) => {
//         const { departmentID } = req.data;
//         return getDepartmentDetails(departmentID); 
//     });

//     this.on('getDepartments', async () => {
//         return getDepartments();
//     });

//     this.on('getDepartmentEmployees', async (req) => { 
//         const { departmentID } = req.data;
//         return getDepartmentEmployees(departmentID);
//     });

//     this.on('getDepartmentManagers', async (req) => { 
//         const { departmentID } = req.data;
//         return getDepartmentManagers(departmentID);
//     });

//     //Department Service --> Actions
//     this.on('addDepartment', async (req) => {
//         return addDepartment(req.data);
//     });
    
//     this.on('updateDepartment', async (req) => {
//         const { departmentID, Name, ManagerID } = req.data;
//         return updateDepartment(departmentID, Name, ManagerID);
//     });

//     this.on('deleteDepartment', async (req) => {
//         const { departmentID } = req.data;    
//         return deleteDepartment(departmentID);
//     });



// });

// // Importing Employee Service Logic
// const {getEmployeeDetails, getEmployeeDepartment} = require('../handlers/employee-handlers');
// const {getEmployees} = require('../handlers/employee-handlers');
// const {getEmployeeByDepartment} = require('../handlers/employee-handlers');
// const {getManagers} = require('../handlers/employee-handlers');
// const {getEmployeeUderManager} = require('../handlers/employee-handlers');
// const {addEmployee} = require('../handlers/employee-handlers');
// const {updateEmployee} = require('../handlers/employee-handlers');
// const {deleteEmployee} = require('../handlers/employee-handlers');

// // Importing Department Service Logic
// const {getDepartmentDetails} = require('../handlers/employee-handlers');
// const {getDepartments} = require('../handlers/employee-handlers');
// const {getDepartmentEmployees} = require('../handlers/employee-handlers');
// const {getDepartmentManagers} = require('../handlers/employee-handlers');
// const {addDepartment} = require('../handlers/employee-handlers');
// const {updateDepartment} = require('../handlers/employee-handlers');
// const {deleteDepartment} = require('../handlers/employee-handlers');