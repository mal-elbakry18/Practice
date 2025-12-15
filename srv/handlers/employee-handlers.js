
const cds = require("@sap/cds");

module.exports = {

  // ───── Employee functions ─────

  getEmployeeDetails: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { employeeID } = req.data;
    return SELECT.one.from(Employee).where({ employeeID });
  },

  getEmployees: async () => {
    const { Employee } = cds.entities("mydb");
    return SELECT.from(Employee);
  },

  getEmployeeDepartment: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { employeeID } = req.data;
    const emp = await SELECT.one.from(Employee).columns("DepartmentID").where({ employeeID });
    return emp ? emp.DepartmentID : null;
  },

  getEmployeeByDepartment: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { departmentID } = req.data; // keep your function param as departmentID
    return SELECT.from(Employee).where({ DepartmentID: departmentID });
  },

  getManagers: async () => {
    const { Employee } = cds.entities("mydb");
    // employees who have a manager
    return SELECT.from(Employee).where`ManagerID is not null`;
  },

  getEmployeeUnderManager: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { managerID } = req.data;
    return SELECT.from(Employee).where({ ManagerID: managerID });
  },

  // ───── Employee actions ─────

  addEmployee: async (req) => {
    const { Employee } = cds.entities("mydb");
    const data = req.data;
    await INSERT.into(Employee).entries(data);
    return data;
  },

  updateEmployee: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { employeeID, Name, DepartmentID, ManagerID } = req.data;

    await UPDATE(Employee)
      .set({ Name, DepartmentID, ManagerID })
      .where({ employeeID });

    return SELECT.one.from(Employee).where({ employeeID });
  },

  deleteEmployee: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { employeeID } = req.data;
    await DELETE.from(Employee).where({ employeeID });
    return `Employee ${employeeID} deleted`;
  },

  // ───── Department functions ─────

  getDepartmentDetails: async (req) => {
    const { Department } = cds.entities("mydb");
    const { departmentID } = req.data;
    return SELECT.one.from(Department).where({ DepartmentID: departmentID });
  },

  getDepartments: async () => {
    const { Department } = cds.entities("mydb");
    return SELECT.from(Department);
  },

  getDepartmentEmployees: async (req) => {
    const { Employee } = cds.entities("mydb");
    const { departmentID } = req.data;
    return SELECT.from(Employee).where({ DepartmentID: departmentID });
  },

  getDepartmentManagers: async (req) => {
    const { Department } = cds.entities("mydb");
    const { departmentID } = req.data;
    return SELECT.one.from(Department).where({ DepartmentID: departmentID }).columns("ManagerID");
  },

  // ───── Department actions ─────

  addDepartment: async (req) => {
    const { Department } = cds.entities("mydb");
    const data = req.data;
    await INSERT.into(Department).entries(data);
    return data;
  },

  updateDepartment: async (req) => {
    const { Department } = cds.entities("mydb");
    const { departmentID, DepartmentName, ManagerID } = req.data;

    await UPDATE(Department)
      .set({ DepartmentName, ManagerID })
      .where({ DepartmentID: departmentID });

    return SELECT.one.from(Department).where({ DepartmentID: departmentID });
  },

  deleteDepartment: async (req) => {
    const { Department } = cds.entities("mydb");
    const { departmentID } = req.data;

    await DELETE.from(Department).where({ DepartmentID: departmentID });
    return `Department ${departmentID} deleted`;
  }
};


// const cds = require('@sap/cds')

// ///////////////////////////////////////////////
// //Employee details' handler
// module.exports = {
//   getEmployeeDetails: async (employeeID) => {
//     console.log("Inside getEmployeeDetails handler");
//     //const { Employee } = cds.entities('mydb');  
//     return SELECT.one.from(Employee).where({ employeeID });
//   },
//   getEmployees: async () => {
//     console.log("Inside getEmployees handler");
//     const { Employee } = cds.entities('mydb');   
//     return SELECT.from(Employee);
//   },

//   getEmployeeDepartment: async (employeeID) => {
//     console.log("Inside getEmployeeDepartment handler");
//     const employee = await SELECT.one.from(Employee).where({ employeeID }); 
//     return employee ? employee.DepartmentID : null;
//   },
//   getEmployeeByDepartment: async (DepartmentID) => {
//     console.log("Inside getEmployeeByDepartment handler");
   
//    // const { Employee } = cds.entities('mydb');  
//     const employee = await SELECT.from(Employee).where({ DepartmentID });
//     return employee;
//   },
//   getManagers: async () => {
//     console.log("Inside getManagers handler");
//    // const { Employee } = cds.entities('mydb');
//     return SELECT.from(Employee).where({ ManagerID: { '!=': null } });

//   },
//   getEmployeeUderManager: async (ManagerID) => {
//     console.log("Inside getEmployeeUnderManager handler");
    
//     return SELECT.from(Employee).where({ ManagerID });
//   },


//   //Employee actions' handlers
//   addEmployee: async (newEmployee) => {
//     console.log("Inside addEmployee handler");
    
//     await INSERT.into(Employee).entries(newEmployee);
//     return newEmployee;
//   },
//   updateEmployee: async (employeeID, Name, DepartmentID, ManagerID) => {
//     console.log("Inside updateEmployee handler");
//    // const { employeeID, Name, DepartmentID, ManagerID } = req.data;
//     //const { Employee } = cds.entities('mydb');
//     await UPDATE(Employee).set({ Name, DepartmentID, ManagerID }).where({ employeeID });
//     return SELECT.one.from(Employee).where({ employeeID });
//   },
//   deleteEmployee: async (employeeID) => {
//     console.log("Inside deleteEmployee handler");
//     //const { Employee } = cds.entities('mydb');
//     await DELETE.from(Employee).where({ employeeID });
//     return { message: `Employee with ID ${employeeID} deleted successfully.` };
//   },



//   //Department details' handler
//   getDepartmentDetails: async (departmentID) => {
//     console.log("Inside getDepartmentDetails handler");
//     //const { Department } = cds.entities('mydb');  
//     return SELECT.one.from(Department).where({ DepartmentID: departmentID});
//   },
//   getDepartments: async () => {
//     console.log("Inside getDepartments handler");
//     const { Department } = cds.entities('mydb');   
//     return SELECT.from(Department);
//   },
//   getDepartmentEmployees: async (departmentID) => {
//   console.log("Inside getDepartmentEmployees handler");
//   return SELECT.from(Employees).where({ DepartmentID: departmentID }).columns('*','Employees.* ');
//   },
//   getDepartmentManagers: async (departmentID) => {
//     console.log("Inside getDepartmentManagers handler");
//     return SELECT.from(Department).where({ DepartmentID: departmentID, ManagerID: { '!=': null } });
//   },


//   //Department actions' handlers
//   addDepartment: async (newDepartment) => {
//     console.log("Inside addDepartment handler");
//     //const newDepartment = req.data;
//     await INSERT.into(Department).entries(newDepartment);
//     return newDepartment;
//   },

//   updateDepartment: async (departmentID, Name, ManagerID) => {
//     console.log("Inside updateDepartment handler");
//     //const { departmentID, Name, ManagerID } = req.data; 
//     await UPDATE(Department).set({ Name, ManagerID }).where({ departmentID });
//     return SELECT.one.from(Department).where({ departmentID });
//   },

//   deleteDepartment: async (departmentID) => {
//     console.log("Inside deleteDepartment handler");
//     await DELETE.from(Department).where({ departmentID });
//     return { message: `Department with ID ${departmentID} deleted successfully.` };
//   }
        
// };
// ///////////////////////////////////////////////

