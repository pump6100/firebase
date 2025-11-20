# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetWatchlistForUser*](#getwatchlistforuser)
  - [*ListProductsByCategory*](#listproductsbycategory)
- [**Mutations**](#mutations)
  - [*AddNewWatchlistItem*](#addnewwatchlistitem)
  - [*UpdateWatchlistItemNotes*](#updatewatchlistitemnotes)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetWatchlistForUser
You can execute the `GetWatchlistForUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getWatchlistForUser(vars: GetWatchlistForUserVariables): QueryPromise<GetWatchlistForUserData, GetWatchlistForUserVariables>;

interface GetWatchlistForUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetWatchlistForUserVariables): QueryRef<GetWatchlistForUserData, GetWatchlistForUserVariables>;
}
export const getWatchlistForUserRef: GetWatchlistForUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getWatchlistForUser(dc: DataConnect, vars: GetWatchlistForUserVariables): QueryPromise<GetWatchlistForUserData, GetWatchlistForUserVariables>;

interface GetWatchlistForUserRef {
  ...
  (dc: DataConnect, vars: GetWatchlistForUserVariables): QueryRef<GetWatchlistForUserData, GetWatchlistForUserVariables>;
}
export const getWatchlistForUserRef: GetWatchlistForUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getWatchlistForUserRef:
```typescript
const name = getWatchlistForUserRef.operationName;
console.log(name);
```

### Variables
The `GetWatchlistForUser` query requires an argument of type `GetWatchlistForUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetWatchlistForUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `GetWatchlistForUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetWatchlistForUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetWatchlistForUserData {
  watchlists: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    createdAt: TimestampString;
  } & Watchlist_Key)[];
}
```
### Using `GetWatchlistForUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getWatchlistForUser, GetWatchlistForUserVariables } from '@dataconnect/generated';

// The `GetWatchlistForUser` query requires an argument of type `GetWatchlistForUserVariables`:
const getWatchlistForUserVars: GetWatchlistForUserVariables = {
  userId: ..., 
};

// Call the `getWatchlistForUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getWatchlistForUser(getWatchlistForUserVars);
// Variables can be defined inline as well.
const { data } = await getWatchlistForUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getWatchlistForUser(dataConnect, getWatchlistForUserVars);

console.log(data.watchlists);

// Or, you can use the `Promise` API.
getWatchlistForUser(getWatchlistForUserVars).then((response) => {
  const data = response.data;
  console.log(data.watchlists);
});
```

### Using `GetWatchlistForUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getWatchlistForUserRef, GetWatchlistForUserVariables } from '@dataconnect/generated';

// The `GetWatchlistForUser` query requires an argument of type `GetWatchlistForUserVariables`:
const getWatchlistForUserVars: GetWatchlistForUserVariables = {
  userId: ..., 
};

// Call the `getWatchlistForUserRef()` function to get a reference to the query.
const ref = getWatchlistForUserRef(getWatchlistForUserVars);
// Variables can be defined inline as well.
const ref = getWatchlistForUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getWatchlistForUserRef(dataConnect, getWatchlistForUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.watchlists);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.watchlists);
});
```

## ListProductsByCategory
You can execute the `ListProductsByCategory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProductsByCategory(vars: ListProductsByCategoryVariables): QueryPromise<ListProductsByCategoryData, ListProductsByCategoryVariables>;

interface ListProductsByCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProductsByCategoryVariables): QueryRef<ListProductsByCategoryData, ListProductsByCategoryVariables>;
}
export const listProductsByCategoryRef: ListProductsByCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProductsByCategory(dc: DataConnect, vars: ListProductsByCategoryVariables): QueryPromise<ListProductsByCategoryData, ListProductsByCategoryVariables>;

interface ListProductsByCategoryRef {
  ...
  (dc: DataConnect, vars: ListProductsByCategoryVariables): QueryRef<ListProductsByCategoryData, ListProductsByCategoryVariables>;
}
export const listProductsByCategoryRef: ListProductsByCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProductsByCategoryRef:
```typescript
const name = listProductsByCategoryRef.operationName;
console.log(name);
```

### Variables
The `ListProductsByCategory` query requires an argument of type `ListProductsByCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListProductsByCategoryVariables {
  category: string;
}
```
### Return Type
Recall that executing the `ListProductsByCategory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProductsByCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProductsByCategoryData {
  products: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    imageUrl?: string | null;
    manufacturer?: string | null;
  } & Product_Key)[];
}
```
### Using `ListProductsByCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProductsByCategory, ListProductsByCategoryVariables } from '@dataconnect/generated';

// The `ListProductsByCategory` query requires an argument of type `ListProductsByCategoryVariables`:
const listProductsByCategoryVars: ListProductsByCategoryVariables = {
  category: ..., 
};

// Call the `listProductsByCategory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProductsByCategory(listProductsByCategoryVars);
// Variables can be defined inline as well.
const { data } = await listProductsByCategory({ category: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProductsByCategory(dataConnect, listProductsByCategoryVars);

console.log(data.products);

// Or, you can use the `Promise` API.
listProductsByCategory(listProductsByCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.products);
});
```

### Using `ListProductsByCategory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProductsByCategoryRef, ListProductsByCategoryVariables } from '@dataconnect/generated';

// The `ListProductsByCategory` query requires an argument of type `ListProductsByCategoryVariables`:
const listProductsByCategoryVars: ListProductsByCategoryVariables = {
  category: ..., 
};

// Call the `listProductsByCategoryRef()` function to get a reference to the query.
const ref = listProductsByCategoryRef(listProductsByCategoryVars);
// Variables can be defined inline as well.
const ref = listProductsByCategoryRef({ category: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProductsByCategoryRef(dataConnect, listProductsByCategoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.products);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.products);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## AddNewWatchlistItem
You can execute the `AddNewWatchlistItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addNewWatchlistItem(vars: AddNewWatchlistItemVariables): MutationPromise<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;

interface AddNewWatchlistItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddNewWatchlistItemVariables): MutationRef<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;
}
export const addNewWatchlistItemRef: AddNewWatchlistItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addNewWatchlistItem(dc: DataConnect, vars: AddNewWatchlistItemVariables): MutationPromise<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;

interface AddNewWatchlistItemRef {
  ...
  (dc: DataConnect, vars: AddNewWatchlistItemVariables): MutationRef<AddNewWatchlistItemData, AddNewWatchlistItemVariables>;
}
export const addNewWatchlistItemRef: AddNewWatchlistItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addNewWatchlistItemRef:
```typescript
const name = addNewWatchlistItemRef.operationName;
console.log(name);
```

### Variables
The `AddNewWatchlistItem` mutation requires an argument of type `AddNewWatchlistItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddNewWatchlistItemVariables {
  watchlistId: UUIDString;
  productId: UUIDString;
}
```
### Return Type
Recall that executing the `AddNewWatchlistItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddNewWatchlistItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddNewWatchlistItemData {
  watchlistItem_insert: WatchlistItem_Key;
}
```
### Using `AddNewWatchlistItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addNewWatchlistItem, AddNewWatchlistItemVariables } from '@dataconnect/generated';

// The `AddNewWatchlistItem` mutation requires an argument of type `AddNewWatchlistItemVariables`:
const addNewWatchlistItemVars: AddNewWatchlistItemVariables = {
  watchlistId: ..., 
  productId: ..., 
};

// Call the `addNewWatchlistItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addNewWatchlistItem(addNewWatchlistItemVars);
// Variables can be defined inline as well.
const { data } = await addNewWatchlistItem({ watchlistId: ..., productId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addNewWatchlistItem(dataConnect, addNewWatchlistItemVars);

console.log(data.watchlistItem_insert);

// Or, you can use the `Promise` API.
addNewWatchlistItem(addNewWatchlistItemVars).then((response) => {
  const data = response.data;
  console.log(data.watchlistItem_insert);
});
```

### Using `AddNewWatchlistItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addNewWatchlistItemRef, AddNewWatchlistItemVariables } from '@dataconnect/generated';

// The `AddNewWatchlistItem` mutation requires an argument of type `AddNewWatchlistItemVariables`:
const addNewWatchlistItemVars: AddNewWatchlistItemVariables = {
  watchlistId: ..., 
  productId: ..., 
};

// Call the `addNewWatchlistItemRef()` function to get a reference to the mutation.
const ref = addNewWatchlistItemRef(addNewWatchlistItemVars);
// Variables can be defined inline as well.
const ref = addNewWatchlistItemRef({ watchlistId: ..., productId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addNewWatchlistItemRef(dataConnect, addNewWatchlistItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watchlistItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watchlistItem_insert);
});
```

## UpdateWatchlistItemNotes
You can execute the `UpdateWatchlistItemNotes` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateWatchlistItemNotes(vars: UpdateWatchlistItemNotesVariables): MutationPromise<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;

interface UpdateWatchlistItemNotesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateWatchlistItemNotesVariables): MutationRef<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;
}
export const updateWatchlistItemNotesRef: UpdateWatchlistItemNotesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateWatchlistItemNotes(dc: DataConnect, vars: UpdateWatchlistItemNotesVariables): MutationPromise<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;

interface UpdateWatchlistItemNotesRef {
  ...
  (dc: DataConnect, vars: UpdateWatchlistItemNotesVariables): MutationRef<UpdateWatchlistItemNotesData, UpdateWatchlistItemNotesVariables>;
}
export const updateWatchlistItemNotesRef: UpdateWatchlistItemNotesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateWatchlistItemNotesRef:
```typescript
const name = updateWatchlistItemNotesRef.operationName;
console.log(name);
```

### Variables
The `UpdateWatchlistItemNotes` mutation requires an argument of type `UpdateWatchlistItemNotesVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateWatchlistItemNotesVariables {
  watchlistId: UUIDString;
  productId: UUIDString;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `UpdateWatchlistItemNotes` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateWatchlistItemNotesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateWatchlistItemNotesData {
  watchlistItem_update?: WatchlistItem_Key | null;
}
```
### Using `UpdateWatchlistItemNotes`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateWatchlistItemNotes, UpdateWatchlistItemNotesVariables } from '@dataconnect/generated';

// The `UpdateWatchlistItemNotes` mutation requires an argument of type `UpdateWatchlistItemNotesVariables`:
const updateWatchlistItemNotesVars: UpdateWatchlistItemNotesVariables = {
  watchlistId: ..., 
  productId: ..., 
  notes: ..., // optional
};

// Call the `updateWatchlistItemNotes()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateWatchlistItemNotes(updateWatchlistItemNotesVars);
// Variables can be defined inline as well.
const { data } = await updateWatchlistItemNotes({ watchlistId: ..., productId: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateWatchlistItemNotes(dataConnect, updateWatchlistItemNotesVars);

console.log(data.watchlistItem_update);

// Or, you can use the `Promise` API.
updateWatchlistItemNotes(updateWatchlistItemNotesVars).then((response) => {
  const data = response.data;
  console.log(data.watchlistItem_update);
});
```

### Using `UpdateWatchlistItemNotes`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateWatchlistItemNotesRef, UpdateWatchlistItemNotesVariables } from '@dataconnect/generated';

// The `UpdateWatchlistItemNotes` mutation requires an argument of type `UpdateWatchlistItemNotesVariables`:
const updateWatchlistItemNotesVars: UpdateWatchlistItemNotesVariables = {
  watchlistId: ..., 
  productId: ..., 
  notes: ..., // optional
};

// Call the `updateWatchlistItemNotesRef()` function to get a reference to the mutation.
const ref = updateWatchlistItemNotesRef(updateWatchlistItemNotesVars);
// Variables can be defined inline as well.
const ref = updateWatchlistItemNotesRef({ watchlistId: ..., productId: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateWatchlistItemNotesRef(dataConnect, updateWatchlistItemNotesVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watchlistItem_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watchlistItem_update);
});
```

