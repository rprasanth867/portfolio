
### React(TanStack) Query
- data fetching library for web application
- fetching
- without state management
- caching
- synchronizing
- updating server state
- zero-config
- customized
- many lines of complicated code can be replaced by TanStack Query
- application maintainable
- application feel faster
- save bandwidth
- dedicated devtools
- typescript compatible
- polling
- parallel queries
- network mode
- retries
- mutations

```javascript
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Example />
    </QueryClientProvider>
  )
}

function Example() {
  const { isPending, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: () => fetch('https://api.github.com/repos/TanStack/query').then((res) =>
        res.json(),
      ),
  })

  if (isPending) return 'Loading...'

  if (error) return 'An error has occurred: ' + error.message

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.description}</p>
      <strong>👀 {data.subscribers_count}</strong>{' '}
      <strong>✨ {data.stargazers_count}</strong>{' '}
      <strong>🍴 {data.forks_count}</strong>
    </div>
  )
}
```


#### useQuery (hook):
- it is declarative dependency on async data
- queryKey: unique key to identify a query
- queryFn: any function that return a promise (usually returns fetch)
- queries: dynamic parallel queries
- enabled: control when it should trigger
- refetchInterval: polling
- refetchIntervalInBackground: background polling
- retry: will retry failed requests before displaying an error
- retryDelay: delay of retry

```javascript
const { isPending, isLoading, isError, data, error, status, fetchStatus, refetch, isFetching } = useQuery({
    queryKey: ['todos', { status, page }],
    queryFn: async ({ queryKey }) => {
        const [_key, { status, page }] = queryKey
        const response = await fetch('/todos/' + todoId)
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
    },
  })

// dynamic parallel queries
const userQueries = useQueries({
    queries: users.map((user) => {
      return {
        queryKey: ['user', user.id],
        queryFn: () => fetchUserById(user.id),
      }
    }),
  })

// mutations
const mutation = useMutation({
    mutationFn: (newTodo) => {
      return axios.post('/todos', newTodo)
    },
  })

<button
    onClick={() => {
        mutation.mutate({ id: new Date(), title: 'Do Laundry' })
     }}
 >
     Create Todo
 </button>
```

#### Mutate Data:
- It means updating data in the server
- Mutate data using React Server Functions
