import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddNewWatchlistItemData {
  watchlistItem_insert: WatchlistItem_Key;
}

export interface AddNewWatchlistItemVariables {
  watchlistId: UUIDString;
  productId: UUIDString;
}

export interface GetWatchlistForUserData {
  watchlists: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    createdAt: TimestampString;
  } & Watchlist_Key)[];
}

export interface GetWatchlistForUserVariables {
  userId: UUIDString;
}

export interface ListProductsByCategoryData {
  products: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    imageUrl?: string | null;
    manufacturer?: string | null;
  } & Product_Key)[];
}

export interface ListProductsByCategoryVariables {
  category: string;
}

export interface PriceEntry_Key {
  id: UUIDString;
  __typename?: 'PriceEntry_Key';
}

export interface Product_Key {
  id: UUIDString;
  __typename?: 'Product_Key';
}

export interface Retailer_Key {
  id: UUIDString;
  __typename?: 'Retailer_Key';
}

export interface UpdateWatchlistItemNotesData {
  watchlistItem_update?: WatchlistItem_Key | null;
}

export interface UpdateWatchlistItemNotesVariables {
  watchlistId: UUIDString;
  productId: UUIDString;
  notes?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WatchlistItem_Key {
  watchlistId: UUIDString;
  productId: UUIDString;
  __typename?: 'WatchlistItem_Key';
}

export interface Watchlist_Key {
  id: UUIDString;
  __typename?: 'Watchlist_Key';
}

interface AddNewWatchlistItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddNewWatchlistItemVariables): MutationRef<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddNewWatchlistItemVariables): MutationRef<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;
  operationName: string;
}
export const addNewWatchlistItemRef: AddNewWatchlistItemRef;

export function addNewWatchlistItem(vars: AddNewWatchlistItemVariables): MutationPromise<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;
export function addNewWatchlistItem(dc: DataConnect, vars: AddNewWatchlistItemVariables): MutationPromise<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;

interface GetWatchlistForUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetWatchlistForUserVariables): QueryRef<GetWatchlistForUserData, GetWatchlistForUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetWatchlistForUserVariables): QueryRef<GetWatchlistForUserData, GetWatchlistForUserVariables>;
  operationName: string;
}
export const getWatchlistForUserRef: GetWatchlistForUserRef;

export function getWatchlistForUser(vars: GetWatchlistForUserVariables): QueryPromise<GetWatchlistForUserData, GetWatchlistForUserVariables>;
export function getWatchlistForUser(dc: DataConnect, vars: GetWatchlistForUserVariables): QueryPromise<GetWatchlistForUserData, GetWatchlistForUserVariables>;

interface UpdateWatchlistItemNotesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateWatchlistItemNotesVariables): MutationRef<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateWatchlistItemNotesVariables): MutationRef<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;
  operationName: string;
}
export const updateWatchlistItemNotesRef: UpdateWatchlistItemNotesRef;

export function updateWatchlistItemNotes(vars: UpdateWatchlistItemNotesVariables): MutationPromise<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;
export function updateWatchlistItemNotes(dc: DataConnect, vars: UpdateWatchlistItemNotesVariables): MutationPromise<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;

interface ListProductsByCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProductsByCategoryVariables): QueryRef<ListProductsByCategoryData, ListProductsByCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListProductsByCategoryVariables): QueryRef<ListProductsByCategoryData, ListProductsByCategoryVariables>;
  operationName: string;
}
export const listProductsByCategoryRef: ListProductsByCategoryRef;

export function listProductsByCategory(vars: ListProductsByCategoryVariables): QueryPromise<ListProductsByCategoryData, ListProductsByCategoryVariables>;
export function listProductsByCategory(dc: DataConnect, vars: ListProductsByCategoryVariables): QueryPromise<ListProductsByCategoryData, ListProductsByCategoryVariables>;

