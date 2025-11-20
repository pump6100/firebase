const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'web-app-1',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const addNewWatchlistItemRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddNewWatchlistItem', inputVars);
}
addNewWatchlistItemRef.operationName = 'AddNewWatchlistItem';
exports.addNewWatchlistItemRef = addNewWatchlistItemRef;

exports.addNewWatchlistItem = function addNewWatchlistItem(dcOrVars, vars) {
  return executeMutation(addNewWatchlistItemRef(dcOrVars, vars));
};

const getWatchlistForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetWatchlistForUser', inputVars);
}
getWatchlistForUserRef.operationName = 'GetWatchlistForUser';
exports.getWatchlistForUserRef = getWatchlistForUserRef;

exports.getWatchlistForUser = function getWatchlistForUser(dcOrVars, vars) {
  return executeQuery(getWatchlistForUserRef(dcOrVars, vars));
};

const updateWatchlistItemNotesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateWatchlistItemNotes', inputVars);
}
updateWatchlistItemNotesRef.operationName = 'UpdateWatchlistItemNotes';
exports.updateWatchlistItemNotesRef = updateWatchlistItemNotesRef;

exports.updateWatchlistItemNotes = function updateWatchlistItemNotes(dcOrVars, vars) {
  return executeMutation(updateWatchlistItemNotesRef(dcOrVars, vars));
};

const listProductsByCategoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListProductsByCategory', inputVars);
}
listProductsByCategoryRef.operationName = 'ListProductsByCategory';
exports.listProductsByCategoryRef = listProductsByCategoryRef;

exports.listProductsByCategory = function listProductsByCategory(dcOrVars, vars) {
  return executeQuery(listProductsByCategoryRef(dcOrVars, vars));
};
