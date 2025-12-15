
namespace mydb;

// Single item standalone entity for checklist item
entity ListItem {
    key ID             : Integer;
    Name               : String(100);
    Description        : String(255); 
    OnboardingList     : Association to OnboardingList;
}

// Single onboarding list entity containing multiple checklist items
entity OnboardingList {
    key ID    : Integer;
    Title     : String(100);

    // Composition of many ListItem, linked via ListItem.OnboardingList
    Items     : Composition of many ListItem
                  on Items.OnboardingList = $self;
    // Admin who created the list
    ManagerID : Integer;
    Manager   : Association to Employee
                  on Manager.employeeID = $self.ManagerID;

    employeeID : Integer;
    EmployeeOnboardingStatus : Association to one EmployeeOnboardingStatus
                            on EmployeeOnboardingStatus.employeeID = $self.employeeID;

    
}

///////////////////////////////////////////////////////////////////////////////////////////////////////
// Entities for Employee and Department

entity Employee {
    key employeeID      : Integer;
    Name                : String(50);

    DepartmentID        : Integer;
    Department          : Association to one Department
                            on Department.DepartmentID = $self.DepartmentID;

    EmployeeOnboardingStatus : Association to one EmployeeOnboardingStatus
                            on EmployeeOnboardingStatus.employeeID = $self.employeeID;

    ManagerID           : Integer;  // Make this same type as employeeID
    // Manager of this employee (also an Employee)
    Manager             : Association to one Employee
                            on Manager.employeeID = $self.ManagerID;
}

entity Department {
    key DepartmentID     : Integer;
    DepartmentName       : String(50);

    Employees            : Association to many Employee
                            on Employees.DepartmentID = $self.DepartmentID;

    ManagerID            : Integer;
    Manager             : Association to one Employee
                            on Manager.employeeID = $self.ManagerID;
}

//////////////////////////////////////////////////////////////////////////////////////////////////
// Connection between Employee and Onboarding List with status 

entity EmployeeOnboardingStatus {
    key employeeID      : Integer;
    Employee            : Association to Employee
                            on Employee.employeeID = $self.employeeID;

    key OnboardingListID    : Integer;
    OnboardingList      : Association to OnboardingList
                            on OnboardingList.ID = $self.OnboardingListID;

    Status              : String(50);
    // LastUpdated      : DateTime; // you can add this later
}


//commented code for reference
/*
// //Single item standalone entity for checklist item
// entity ListItem {
//     key ID : UUID;
//     Name  : String(100);
//     Description : String(255); 
//     OnboardingList: Association to OnboardingList;
// }

// //single onboarding list entity containing multiple checklist items
// entity OnboardingList{
//     key ID : UUID;
//     Title : String(100);
//     Items : Composition of many ListItem on Items.ID = $self.ID;

//     //Admin who created the list
//     // AdminID : UUID; 
//     // Admin : Association to Employee on Admin.AdminID = $self.AdminID;
// }

// // // table contain all the lists created by admin  
// // entity OnboardingLists {
// //     key OnboardingListID : UUID;
// //     OnboardingListName : String(100);
// //     OnboardingList : Association to OnboardingList on OnboardingList.ID = $self.OnboardingListID;
// // }


// ///////////////////////////////////////////////////////////////////////////////////////////////////////
// //Entities for Employee and Department
// // entity Employee {
// //     key employeeID : UUID;
// //     Name : String(50);
// //     DepartmentID : Integer;
// //     Department: Association to one Department on Department.DepartmentID = $self.DepartmentID;
// //     EmployeeOnboardingStatus : Association to one EmployeeOnboardingStatus on EmployeeOnboardingStatus.employeeID = $self.employeeID;
// //     ManagerID : UUID;
// //     Employee : Association to one Employee on Manager.employeeID = $self.ManagerID;
// // }
// entity Employee {
//     key employeeID : Integer;
//     Name           : String(50);
//     DepartmentID   : Integer;
//     Department     : Association to one Department
//                         on Department.DepartmentID = $self.DepartmentID;
//     EmployeeOnboardingStatus : Association to one EmployeeOnboardingStatus
//                         on EmployeeOnboardingStatus.employeeID = $self.employeeID;
//     ManagerID      : UUID;
//     // Manager of this employee (also an Employee)
//     Manager        : Association to one Employee
//                         on Manager.employeeID = $self.ManagerID;
// }


// entity Department {
//     key DepartmentID : UUID;
//     DepartmentName : String(50);
//     Employees : Association to many Employee on Employees.DepartmentID = $self.DepartmentID;
    
//    // ManagerID : UUID;
// }

// // entity Admin{
// //     key AdminID : UUID;
// //     Name : String(50);
// //     Email : String(100); 
// // }
// //////////////////////////////////////////////////////////////////////////////////////////////////
// //Connection between User and Onboarding List with status 

// entity EmployeeOnboardingStatus {
//     key employeeID : Integer;
//     Employee : Association to Employee on Employee.employeeID = $self.employeeID;
//     OnboardingListID : UUID;
//     OnboardingList : Association to OnboardingList on OnboardingList.ID = $self.OnboardingListID;
//     Status : String(50);
//     //LastUpdated : DateTime;
// }
*/