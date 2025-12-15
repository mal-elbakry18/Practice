const cds = require('@sap/cds')

///////////////////////////////////////////////
//OnBoardingList's handler
module.exports = {
    //ListItems --> functions
    getListItem: async (listItemID) => {
        console.log("Inside getListItem handler"); 
        ListItem = await SELECT.one.from(ListItem).where({ listItemID });
        return ListItem;
    },
    getListItems: async () => {
        console.log("Inside getListItems handler");
        const ListItems = await SELECT.from(ListItem);
        return ListItems;
    },
    getListItemDescription: async (listItemID) => {
        console.log("Inside getListItemDescription handler");
        const listItem = await SELECT.one.from(ListItem).where({ listItemID });
        return listItem ? listItem.Description : null;
    },
    getListItemName: async (listItemID) => {
        console.log("Inside getListItemName handler");
        const listItem = await SELECT.one.from(ListItem).where({ listItemID });
        return listItem ? listItem.Name : null;
    },
    getListItemOnBoardingList: async (listItemID) => {
        console.log("Inside getListItemOnBoardingList handler");
        const listItems = await SELECT.from(ListItem).where({ listItemID }).columns('*, OnboardingList.*');
        return listItems;
    },
    getListItemByName: async (Name) => {
        console.log("Inside getListItemByName handler");
        const listItem = await SELECT.one.from(ListItem).where({ Name });
        return listItem;
    },
    getListItemsByOnBoardingList: async (OnboardingListID) => {
        console.log("Inside getListItemsByOnBoardingList handler");
        const listItems = await SELECT.from(ListItem).where({ OnboardingListID });
        return listItems;
    },
    //ListItems --> actions
    addListItem: async (name, description) => {
        console.log("Inside addListItem handler");
        const newListItem = { Name: name, Description: description};
        await INSERT.into(ListItem).entries(newListItem);
        return newListItem;
    },
    addListItemToOnBoardingList: async (listItemID, onboardingListID) => {
        console.log("Inside addListItemToOnBoardingList handler");
        await UPDATE(ListItem).set({ OnboardingListID: onboardingListID }).where({ listItemID });
        return SELECT.one.from(ListItem).where({ listItemID });
    },
    updateListItem: async (listItemID, Name, Description) => {
        console.log("Inside updateListItem handler");
        await UPDATE(ListItem).set({ Name, Description }).where({ listItemID });
        return SELECT.one.from(ListItem).where({ listItemID });
    },
    deleteListItem: async (listItemID) => {
        console.log("Inside deleteListItem handler");
        await DELETE.from(ListItem).where({ listItemID });
        return { message: `ListItem with ID ${listItemID} deleted successfully.` };
    },
    //OnBoardingList --> functions
    getOnboardingList: async (onboardingListID) => {
        console.log("Inside getOnboardingList handler");
        list= await SELECT.one.from(OnboardingList).where({ OnboardingListID: onboardingListID});
        return list;
    },
    getOnboardingLists: async () => {
        console.log("Inside getOnboardingLists handler");
        const lists = await SELECT.from(OnboardingList);
        return lists;
    },
    getOnboardingListByName: async (name) => {
        console.log("Inside getOnboardingListByName handler");
        const list = await SELECT.one.from(OnboardingList).where({ Name: name });
        return list;
    },
    getOnBoardingListManager: async (onboardingListID) => {
        console.log("Inside getOnBoardingListManager handler");
        const list = await SELECT.one.from(OnboardingList).where({ OnboardingListID: onboardingListID }).columns('*, Manager.*');
        return list ? list.Manager : null;     
    },
    getOnBoardingListsByManager: async (managerID) => {
        console.log("Inside getOnBoardingListsByManager handler");
        const lists = await SELECT.from(OnboardingList).where({ ManagerID: managerID });
        return lists;
    },
    getOnBoardingListsByItem: async (listItemID) => {
        console.log("Inside getOnBoardingListsByItem handler");
        const lists = await SELECT.from(OnboardingList).where({ listItems: { listItemID } });
        return lists;  
    },
    getOnBoardingListItemsCount: async (onboardingListID) => {
        console.log("Inside getOnBoardingListItemsCount handler");
        const countResult = await SELECT.from(ListItem).where({ OnboardingListID: onboardingListID }).columns(['count(*) as itemCount']);
        return countResult[0].itemCount;
    },
    getEmployeesForOnBoardingList: async (onboardingListID) => {
        console.log("Inside getEmployeesForOnBoardingList handler");
        const employees = await SELECT.from(Employee).where({ OnboardingListID: onboardingListID });
        return employees;
    },
    //TODO !!: NEED TO FIX THIS FUNCTION
    getEmployeeOnBoardingSummaring: async (employeeID) => {
        console.log("Inside getEmployeeOnBoardingSummaring handler");
        const summary = await SELECT.from(EmployeeOnboardingStatus).where({ EmployeeID: employeeID }).columns('*','EmployeeOnboardingStatus.*');
        return summary;
    },
    getOnBoardingListItems: async (onboardingListID) => {
        console.log("Inside getOnBoardingListItems handler");
        const items = await SELECT.from(ListItem).where({ OnboardingListID: onboardingListID });
        return items;
    },
    getOnBoardingListsEmployees: async (onboardingListID) => {
        console.log("Inside getOnBoardingListsEmployees handler");
        const employees = await SELECT.from(Employee).where({ OnboardingListID: onboardingListID });
        return employees;
    },
    getOnBoardingListWithItems: async (onboardingListID) => {
        console.log("Inside getOnBoardingListWithItems handler");
        const listWithItems = await SELECT.one.from(OnboardingList).where({ OnboardingListID: onboardingListID }).columns('*, listItems.*');
        return listWithItems;
    },
    getOnBoardingListsForEmployee: async (employeeID) => {
        console.log("Inside getOnBoardingListsForEmployee handler");
        const lists = await SELECT.from(OnboardingList).where({ Employees: { EmployeeID: employeeID } });
        return lists;
    },
    // On-Boarding List actions' handlers
    //!!From the logic here will create the item, list
    //  and list with items separately 
    addOnboardingList: async (name, managerID) => {
        console.log("Inside addOnboardingList handler");
        const newOnboardingList = { Name: name, ManagerID: managerID };
        await INSERT.into(OnboardingList).entries(newOnboardingList);
        return newOnboardingList;
    },
    updateOnboardingList: async (onboardingListID, Name, ManagerID, Items, Employee) => {
        console.log("Inside updateOnboardingList handler");
        await UPDATE(OnboardingList).set({ Name, ManagerID, Items, Employee }).where({ onboardingListID });
        return SELECT.one.from(OnboardingList).where({ onboardingListID });
    },
    deleteOnboardingList: async (onboardingListID) => {
        console.log("Inside deleteOnboardingList handler");
        await DELETE.from(OnboardingList).where({ onboardingListID });
        return { message: `OnboardingList with ID ${onboardingListID} deleted successfully.` };
    },

    //EmployeeOnboardingStatus --> functions
    getEmployeeOnboardingStatus: async (employeeID) => {
        console.log("Inside getEmployeeOnboardingStatus handler");
        const status = await SELECT.one.from(EmployeeOnboardingStatus).where({ EmployeeID: employeeID });
        return status;
    },
    getEmployeeOnBoardingStatusByList: async (onboardingListID) => {
        console.log("Inside getEmployeeOnBoardingStatusByList handler");
        const statuses = await SELECT.from(EmployeeOnboardingStatus).where({ OnboardingListID: onboardingListID });
        return statuses;
    },
    getEmployeeOnBoardingStatuses: async () => {
        console.log("Inside getEmployeeOnBoardingStatuses handler");
        const statuses = await SELECT.from(EmployeeOnboardingStatus);
        return statuses;
    },
    getStatus: async (employeeID, onboardingListID) => {
        console.log("Inside getStatus handler");
        const status = await SELECT.one.from(EmployeeOnboardingStatus).where({ EmployeeID: employeeID, OnboardingListID: onboardingListID });
        return status ? status.status : null;
    },
    //EmployeeOnboardingStatus --> actions
    addEmployeeOnBoardingStatus: async (employeeID, onboardingListID, status) => {
        console.log("Inside addEmployeeOnBoardingStatus handler");
        const newStatus = { EmployeeID: employeeID, OnboardingListID: onboardingListID, status };
        await INSERT.into(EmployeeOnboardingStatus).entries(newStatus);
        return newStatus;
    },
    updateEmployeeOnBoardingStatus: async (employeeID, onboardingListID, status) => {
        console.log("Inside updateEmployeeOnBoardingStatus handler");
        await UPDATE(EmployeeOnboardingStatus).set({ status }).where({ EmployeeID: employeeID, OnboardingListID: onboardingListID });
        return SELECT.one.from(EmployeeOnboardingStatus).where({ EmployeeID: employeeID, OnboardingListID: onboardingListID });
    },
    deleteEmployeeOnBoardingStatus: async (employeeID, onboardingListID) => {
        console.log("Inside deleteEmployeeOnBoardingStatus handler");
        await DELETE.from(EmployeeOnboardingStatus).where({ EmployeeID: employeeID, OnboardingListID: onboardingListID });
        return { message: `EmployeeOnboardingStatus with EmployeeID ${employeeID} and OnboardingListID ${onboardingListID} deleted successfully.` };
    },
    deleteOnboardingListStatuses: async (onboardingListID) => {
        console.log("Inside deleteOnboardingListStatuses handler");
        await DELETE.from(EmployeeOnboardingStatus).where({ OnboardingListID: onboardingListID });
        return { message: `EmployeeOnboardingStatuses with OnboardingListID ${onboardingListID} deleted successfully.` };
    },
    removeOnBoardingListFromEmployee: async (onboardingListID, employeeID) => {
        console.log("Inside removeOnBoardingListFromEmployee handler");
        await DELETE.from(EmployeeOnboardingStatus).where({ OnboardingListID: onboardingListID, EmployeeID: employeeID });
        return { message: `EmployeeOnboardingStatus with EmployeeID ${employeeID} and OnboardingListID ${onboardingListID} deleted successfully.` };
    }
}