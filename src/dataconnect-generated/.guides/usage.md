# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useAddNewWatchlistItem, useGetWatchlistForUser, useUpdateWatchlistItemNotes, useListProductsByCategory } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useAddNewWatchlistItem(addNewWatchlistItemVars);

const { data, isPending, isSuccess, isError, error } = useGetWatchlistForUser(getWatchlistForUserVars);

const { data, isPending, isSuccess, isError, error } = useUpdateWatchlistItemNotes(updateWatchlistItemNotesVars);

const { data, isPending, isSuccess, isError, error } = useListProductsByCategory(listProductsByCategoryVars);

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { addNewWatchlistItem, getWatchlistForUser, updateWatchlistItemNotes, listProductsByCategory } from '@dataconnect/generated';


// Operation AddNewWatchlistItem:  For variables, look at type AddNewWatchlistItemVars in ../index.d.ts
const { data } = await AddNewWatchlistItem(dataConnect, addNewWatchlistItemVars);

// Operation GetWatchlistForUser:  For variables, look at type GetWatchlistForUserVars in ../index.d.ts
const { data } = await GetWatchlistForUser(dataConnect, getWatchlistForUserVars);

// Operation UpdateWatchlistItemNotes:  For variables, look at type UpdateWatchlistItemNotesVars in ../index.d.ts
const { data } = await UpdateWatchlistItemNotes(dataConnect, updateWatchlistItemNotesVars);

// Operation ListProductsByCategory:  For variables, look at type ListProductsByCategoryVars in ../index.d.ts
const { data } = await ListProductsByCategory(dataConnect, listProductsByCategoryVars);


```