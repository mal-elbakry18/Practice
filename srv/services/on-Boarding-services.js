const cds = require('@sap/cds')

//////////////////////////////////////
// On-Boarding service implementation
module.exports= cds.service.impl(async function () {

    //Item Service --> Functions
    this.on('getListItem', async (req) => {
        const { listItemID } = req.data;
        return getListItem(listItemID);
    });
    this.on('getListItems', async (req) => {
        return getAllListItems();
    });
    this.on('getListItemDescription', async (req) => {
        const { listItemID } = req.data;
        return getListItemDescription(listItemID);
    });
    this.on('getListItemName', async (req) => {
        const { listItemID } = req.data;
        return getListItemName(listItemID);
    });
    this.on('getListItemOnBoardingList', async (req) => {
        const { listItemID } = req.data;
        return getListItemOnBoardingList(listItemID);
    });
    this.on('getListItemByName', async (req) => {
        const { Name } = req.data;
        return getListItemByName(Name);
    });
    this.on('getListItemsByOnBoardingList', async (req) => {
        const { OnboardingListID } = req.data;
        return getListItemsByOnBoardingList(OnboardingListID);
    });
    //Item Service --> Actions
    this.on('addListItem', async (req) => {
        const { name, description } = req.data;
        return addListItem(name, description);
    });
    this.on('addListItemToOnBoardingList', async (req) => {
        const { listItemID, onboardingListID } = req.data;
        return addListItemToOnBoardingList(listItemID, onboardingListID);
    });
    this.on('updateListItem', async (req) => {
        const { listItemID, Name, Description, OnboardingListID } = req.data;
        return updateListItem(listItemID, Name, Description, OnboardingListID);
    });
    this.on('deleteListItem', async (req) => {
        const { listItemID } = req.data;
        return deleteListItem(listItemID);
    });

    // On-Boarding List Service --> Functions
    this.on('getOnboardingList', async (req) => {
        const { onboardingListID } = req.data;
        return getOnboardingList(onboardingListID);
    });
    this.on('getOnboardingLists', async () => {
        return getOnboardingLists();
    }); 
    this.on('getOnboardingListByName', async (req) => {
        const { name } = req.data;
        return getOnboardingListByName(name);
    });
    this.on('getOnBoardingListManager', async (req) => {
        const { onboardingListID } = req.data;
        return getOnBoardingListManager(onboardingListID);
    });
    this.on('getOnBoardingListsByManager', async (req) => {
        const { managerID } = req.data;
        return getOnBoardingListsByManager(managerID);
    });
    this.on('getOnBoardingListsByItem', async (req) => {
        const { listItemID } = req.data;
        return getOnBoardingListsByItem(listItemID);
    }); 
    this.on('getOnBoardingListItemsCount', async (req) => {
        const { onboardingListID } = req.data;
        return getOnBoardingListItemsCount(onboardingListID);
    });
    this.on('getEmployeesForOnBoardingList', async (req) => {
        const { onboardingListID } = req.data;
        return getEmployeesForOnBoardingList(onboardingListID);
    });
    this.on('getEmployeeOnBoardingSummaring', async (req) => {
        const { employeeID } = req.data;
        return getEmployeeOnBoardingSummaring(employeeID);
    });
    this.on('getOnBoardingListItems', async (req) => {
        const { onboardingListID } = req.data;
        return getOnBoardingListItems(onboardingListID);
    });
    this.on('getOnBoardingListsEmployees', async (req) => {
        const { onboardingListID } = req.data;
        return getOnBoardingListsEmployees(onboardingListID);
    });
    this.on('getOnBoardingListWithItems', async (req) => {
        const { onboardingListID } = req.data;
        return getOnBoardingListWithItems(onboardingListID);
    });
    this.on('getOnBoardingListsForEmployee', async (req) => {
        const { employeeID } = req.data;
        return getOnBoardingListsForEmployee(employeeID);
    });
    // On-Boarding List Service --> Actions
    this.on('addOnboardingList', async (req) => {
        const { name, managerID } = req.data;
        return addOnboardingList(name, managerID);
    });
    this.on('updateOnboardingList', async (req) => {
        const { onboardingListID, Name, ManagerID, Items,Employee } = req.data;
        return updateOnboardingList(onboardingListID, Name, ManagerID, Items,Employee);
    });
    this.on('deleteOnboardingList', async (req) => {
        const { onboardingListID } = req.data;
        return deleteOnboardingList(onboardingListID);
    });

    //Employee On-Boarding Status Service --> Functions
    this.on('getEmployeeOnBoardingStatus', async (req) => {
        const { employeeID } = req.data;
        return getEmployeeOnBoardingStatus(employeeID);
    });
    this.on('getEmployeeOnBoardingStatusByList', async (req) => {
        const { onboardingListID } = req.data;
        return getEmployeeOnBoardingStatusByList(onboardingListID);
    } );
    this.on('getEmployeeOnBoardingStatuses', async () => {
        return getEmployeeOnBoardingStatuses();
    });
    //Not implemented in handler yet 
    this.on('getOnBoardingStatusListItems', async (req) => {
        const { onboardingListID } = req.data;
        return getOnBoardingStatusListItems(onboardingListID);
    });
    this.on('getStatus', async (req) => {
        const { employeeID, onboardingListID } = req.data;
        return getStatus(employeeID, onboardingListID);
    });
    //Employee On-Boarding Status Service --> Actions
    this.on('addEmployeeOnBoardingStatus', async (req) => {
        const { employeeID, onboardingListID, status } = req.data;
        return addEmployeeOnBoardingStatus(employeeID, onboardingListID);
    });
    this.on('updateEmployeeOnBoardingStatus', async (req) => {
        const { employeeID, onboardingListID, status } = req.data;
        return updateEmployeeOnBoardingStatus(employeeID, onboardingListID, status);   
    });
    this.on('deleteEmployeeOnBoardingStatus', async (req) => {
        const { employeeID, onboardingListID } = req.data;
        return deleteEmployeeOnBoardingStatus(employeeID, onboardingListID);   
    });
    this.on('deleteOnboardingListStatuses', async (req) => {
        const { onboardingListID } = req.data;
        return deleteOnboardingListStatuses(onboardingListID);   
    });
    this.on('removeOnBoardingListFromEmployee', async (req) => {
        const { onboardingListID, employeeID } = req.data;
        return removeOnBoardingListFromEmployee(onboardingListID, employeeID);   
    });
});

//Importing requirements
const {getListItem, getAllListItems, getListItemDescription, getListItemName, getListItemOnBoardingList, getListItemByName, getListItemsByOnBoardingList, addListItem, addListItemToOnBoardingList, updateListItem, deleteListItem} = require('../handlers/on-boarding-handler');
const {getOnboardingList, getOnboardingLists, getOnboardingListByName, getOnboardingListsByName, getOnBoardingListManager, getOnBoardingListsByManager, getOnBoardingListsByItem, getOnBoardingListItemsCount, getEmployeesForOnBoardingList, getEmployeeOnBoardingSummaring, getOnBoardingListItems, getOnBoardingListsEmployees, getOnBoardingListWithItems, getOnBoardingListsForEmployee, addOnboardingList, updateOnboardingList, deleteOnboardingList} = require('../handlers/on-boarding-handler');
const {getEmployeeOnBoardingStatus, getEmployeeOnBoardingStatusByList, getEmployeeOnBoardingStatuses, getOnBoardingStatusListItems, getStatus, addEmployeeOnBoardingStatus, updateEmployeeOnBoardingStatus, deleteEmployeeOnBoardingStatus, deleteOnboardingListStatuses, removeOnBoardingListFromEmployee} = require('../handlers/on-boarding-handler');
