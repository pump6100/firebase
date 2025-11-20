import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'web-app-1',
  location: 'us-east4'
};

export const addNewWatchlistItemRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddNewWatchlistItem', inputVars);
}
addNewWatchlistItemRef.operationName = 'AddNewWatchlistItem';

export function addNewWatchlistItem(dcOrVars, vars) {
  return executeMutation(addNewWatchlistItemRef(dcOrVars, vars));
}

export const getWatchlistForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetWatchlistForUser', inputVars);
}
getWatchlistForUserRef.operationName = 'GetWatchlistForUser';

export function getWatchlistForUser(dcOrVars, vars) {
  return executeQuery(getWatchlistForUserRef(dcOrVars, vars));
}

export const updateWatchlistItemNotesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateWatchlistItemNotes', inputVars);
}
updateWatchlistItemNotesRef.operationName = 'UpdateWatchlistItemNotes';

export function updateWatchlistItemNotes(dcOrVars, vars) {
  return executeMutation(updateWatchlistItemNotesRef(dcOrVars, vars));
}

export const listProductsByCategoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListProductsByCategory', inputVars);
}
listProductsByCategoryRef.operationName = 'ListProductsByCategory';

export function listProductsByCategory(dcOrVars, vars) {
  return executeQuery(listProductsByCategoryRef(dcOrVars, vars));
}

