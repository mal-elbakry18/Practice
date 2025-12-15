using mydb as db from '../../db/schema';

service ListService @(path: '/OnBoardingLists') {

  // ───── Exposed Entities ─────
  entity OnboardingLists            as projection on db.OnboardingList;
  entity ListItems                  as projection on db.ListItem;
  entity EmployeeOnboardingStatuses as projection on db.EmployeeOnboardingStatus;
  entity Employees                  as projection on db.Employee;     // FIXED
  entity Departments                as projection on db.Department;   // optional


  // ───── ListItem functions ─────
  function getListItem( listItemID : Integer )
        returns ListItems;

  function getListItems()
        returns many ListItems;

  function getListItemDescription( listItemID : Integer )
        returns String;

  function getListItemName( listItemID : Integer )
        returns String;

  function getListItemOnBoardingList( listItemID : Integer )
        returns OnboardingLists;

  function getListItemByName( name : String )
        returns many ListItems;

  function getListItemsByOnboardingList( onboardingListID : Integer )
        returns many ListItems;


  // ───── ListItem actions ─────
  action addListItem(
        Name               : String,
        Description        : String,
        OnboardingListID   : Integer
  ) returns ListItems;

  action addListItemToOnboardingList(
        ListItemID        : Integer,
        OnboardingListID   : Integer
  ) returns ListItems;

  action updateListItem(
        listItemID        : Integer,
        Name               : String,
        Description        : String,
        OnboardingListID   : Integer
  ) returns ListItems;

  action deleteListItem(
        listItemID : Integer
  ) returns String;


  // ───── OnboardingList functions ─────
  function getOnboardingList( onboardingListID : Integer )
        returns OnboardingLists;

  function getOnboardingLists()
        returns many OnboardingLists;

  function getOnboardingListByName( name : String )
        returns many OnboardingLists;

  function getOnboardingListName( onboardingListID : Integer )
        returns String;

  // FIXED — NOW RETURNS Employees (because projection exists)
  function getOnboardingListManager( onboardingListID : Integer )
        returns Employees;

  function getOnboardingListsByManager( managerID : Integer )
        returns many OnboardingLists;

  function getOnboardingListsByItem( listItemID : Integer )
        returns many OnboardingLists;

  function getOnboardingListItemsCount( onboardingListID : Integer )
        returns Integer;

  // FIXED — NOW RETURNS Employees
  function getEmployeesForOnboardingList( onboardingListID : Integer )
        returns many Employees;

  function getEmployeeOnboardingSummary( employeeID : Integer )
        returns String;

  // ❗REMOVED DUPLICATED getOnboardingListItems


  // Expanded version:
  function getOnboardingListWithItems( onboardingListID : Integer )
        returns OnboardingLists;

  function getOnboardingListsForEmployee( employeeID : Integer )
        returns many OnboardingLists;


  // ───── OnboardingList actions ─────

  action addOnboardingList(
        Name        : String,
        ManagerID   : Integer
  ) returns OnboardingLists;

  // ❗REMOVED INVALID ARRAY PARAMS
  action updateOnboardingList(
        onboardingListID : Integer,
        Name             : String,
        ManagerID        : Integer
  ) returns OnboardingLists;

  action deleteOnboardingList(
        onboardingListID : Integer
  ) returns String;


  // ───── EmployeeOnboardingStatus functions ─────
  function getEmployeeOnboardingStatus( employeeID : Integer )
        returns EmployeeOnboardingStatuses;

  function getEmployeeOnboardingStatusByList( onboardingListID : Integer )
        returns many EmployeeOnboardingStatuses;

  function getEmployeeOnboardingStatuses()
        returns many EmployeeOnboardingStatuses;

  function getStatus( employeeID : Integer, onboardingListID : Integer )
        returns String;


  // ───── EmployeeOnboardingStatus actions ─────

  action assignOnboardingListToEmployee(
        employeeID      : Integer,
        onboardingListID: Integer
  ) returns EmployeeOnboardingStatuses;

  action updateEmployeeOnboardingStatus(
        employeeID      : Integer,
        onboardingListID: Integer,
        Status          : String
  ) returns EmployeeOnboardingStatuses;

  action removeOnboardingListFromEmployee(
        employeeID      : Integer,
        onboardingListID: Integer
  ) returns String;

  action deleteEmployeeOnboardingStatus(
        employeeID      : Integer,
        onboardingListID: Integer
  ) returns String;

  action deleteOnboardingListStatuses(
        onboardingListID: Integer
  ) returns String;
}


// using mydb as db from '../../db/schema';

// service ListService @(path: '/OnBoardingLists'){
  
//       // Onboarding-related entities
//     entity OnboardingList             as projection on db.OnboardingList;
//     entity ListItem                  as projection on db.ListItem;
//     entity EmployeeOnboardingStatus as projection on db.EmployeeOnboardingStatus;
//     entity Employees as projection on db.Employee;

//     //On-Boarding Service Functions and Actions
//     // ───── ListItem functions ─────
//     function getListItem( listItemID : Integer )
//         returns ListItem; 
//     function getListItems()
//         returns many ListItem;
//     function getListItemDescription( listItemID : Integer )
//         returns String;
//     function getListItemName( listItemID : Integer )
//         returns String;
//     function getListItemOnBoardingList( listItemID : Integer )
//         returns OnboardingList;
    
//     function getListItemByName( name : String )
//         returns many ListItem;
//     function getListItemsByOnboardingList( onboardingListID : Integer )
//         returns many ListItem;

//     // ───── ListItem action 
//     action addListItem(
//         Name               : String,
//         Description        : String,
//         OnboardingListID   : Integer // can be null and late rbe filled when added
//     ) returns ListItem;
//     action addListItemToOnboardingList(
//         ListItemID        : Integer,
//         OnboardingListID   : Integer
//     ) returns ListItem;
//     action updateListItem(
//         listItemID        : Integer,
//         Name               : String,
//         Description        : String,
//         OnboardingListID   : Integer
//     ) returns ListItem;

//     action deleteListItem(
//         listItemID        : Integer
//     ) returns String;


//     // ───── Onboarding functions ─────
//     function getOnboardingList( onboardingListID : Integer )
//         returns OnboardingList;

//     function getOnboardingLists()
//         returns many OnboardingList;

//     function getOnboardingListByName( name : String )
//         returns many OnboardingList;
    
//     function getOnboardingListName( onboardingListID : Integer )
//         returns String;

//     function getOnboardingListManager( onboardingListID : Integer )
//         returns Employee;
    
//     function getOnboardingListsByManager( managerID : Integer )
//         returns many OnboardingList;

//     function getOnboardingListsByItem( listItemID : Integer )
//         returns many OnboardingList;

//     function getOnboardingListItemsCount( onboardingListID : Integer )
//         returns Integer;

//     function getEmployeesForOnboardingList( onboardingListID : Integer )
//         returns many Employee;

//         //Get all status for specific employee
//     function getEmployeeOnboardingSummary( employeeID : Integer )
//         returns String;
    
//     function getOnboardingListsEmployees( onboardingListID : Integer )
//         returns many Employee;
  

//     function getOnboardingListWithItems( onboardingListID : Integer )
//         returns OnboardingList;

//     function getOnboardingListsForEmployee( employeeID : Integer )
//         returns many OnboardingList;

//     //───── OnboardingLIST actions ─────

//     action addOnboardingList(
//         Name        : String,
//         ManagerID   : Integer
//     ) returns OnboardingList;

//     action updateOnboardingList(
//         onboardingListID : Integer,
//         Name        : String,
//         ManagerID   : Integer,
//         Items       : Integer,  // List of ListItem IDs to be associated
//         Employee    : Integer   // List of Employee IDs to be associated
//     ) returns OnboardingList;

//     action deleteOnboardingList(
//         onboardingListID : Integer
//     ) returns String;
//     // ───── EmployeeOnboardingStatus functions ─────
    
//     function getEmployeeOnboardingStatus( employeeID : Integer )
//         returns EmployeeOnboardingStatus;
    
//     //Function to get all the status of this list with different employees
//     function getEmployeeOnboardingStatusByList( onboardingListID : Integer )
//         returns many EmployeeOnboardingStatus;
    
//     function getEmployeeOnboardingStatuses()
//         returns many EmployeeOnboardingStatus;

//     function getOnboardingListItems( onboardingListID : Integer )
//         returns many ListItem;

//     function getStatus( employeeID : Integer, onboardingListID : Integer )
//         returns String; 
     
//     // ───── Onboarding actions (change data) ─────

//     action assignOnboardingListToEmployee(
//         employeeID      : Integer,
//         onboardingListID: Integer
//     ) returns EmployeeOnboardingStatus;

//     action updateEmployeeOnboardingStatus(
//         employeeID      : Integer,
//         onboardingListID: Integer,
//         Status          : String
//     ) returns EmployeeOnboardingStatus;

//     //delete connection between employee and onboarding list   
//     action removeOnboardingListFromEmployee(
//         employeeID      : Integer,
//         onboardingListID: Integer
//     ) returns String;

//     //delete specific status entry
//     action deleteEmployeeOnboardingStatus(
//         employeeID      : Integer,
//         onboardingListID: Integer
//     ) returns String;

//     //delete all statuses related to specific onboarding list
//     action deleteOnboardingListStatuses(
//         onboardingListID: Integer
//     ) returns String;

// }