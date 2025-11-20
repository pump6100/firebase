import { AddNewWatchlistItemData, AddNewWatchlistItemVariables, GetWatchlistForUserData, GetWatchlistForUserVariables, UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables, ListProductsByCategoryData, ListProductsByCategoryVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useAddNewWatchlistItem(options?: useDataConnectMutationOptions<AddNewWatchlistItemData, FirebaseError, AddNewWatchlistItemVariables>): UseDataConnectMutationResult<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;
export function useAddNewWatchlistItem(dc: DataConnect, options?: useDataConnectMutationOptions<AddNewWatchlistItemData, FirebaseError, AddNewWatchlistItemVariables>): UseDataConnectMutationResult<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;

export function useGetWatchlistForUser(vars: GetWatchlistForUserVariables, options?: useDataConnectQueryOptions<GetWatchlistForUserData>): UseDataConnectQueryResult<GetWatchlistForUserData, GetWatchlistForUserVariables>;
export function useGetWatchlistForUser(dc: DataConnect, vars: GetWatchlistForUserVariables, options?: useDataConnectQueryOptions<GetWatchlistForUserData>): UseDataConnectQueryResult<GetWatchlistForUserData, GetWatchlistForUserVariables>;

export function useUpdateWatchlistItemNotes(options?: useDataConnectMutationOptions<UpdateWatchlistItemNotesData, FirebaseError, UpdateWatchlistItemNotesVariables>): UseDataConnectMutationResult<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;
export function useUpdateWatchlistItemNotes(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateWatchlistItemNotesData, FirebaseError, UpdateWatchlistItemNotesVariables>): UseDataConnectMutationResult<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;

export function useListProductsByCategory(vars: ListProductsByCategoryVariables, options?: useDataConnectQueryOptions<ListProductsByCategoryData>): UseDataConnectQueryResult<ListProductsByCategoryData, ListProductsByCategoryVariables>;
export function useListProductsByCategory(dc: DataConnect, vars: ListProductsByCategoryVariables, options?: useDataConnectQueryOptions<ListProductsByCategoryData>): UseDataConnectQueryResult<ListProductsByCategoryData, ListProductsByCategoryVariables>;
