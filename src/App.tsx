import { useState } from 'react'
import './App.css'
import useDebounce from './hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import fetchProducts from './services/fetchProducts';

function App() {

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);


  const { data, isError, error, isPending } = useQuery({
    queryKey: ['products', debouncedQuery],
    queryFn: ({ signal }) => fetchProducts(debouncedQuery, signal),
    enabled: debouncedQuery.trim().length > 0,
    staleTime: 30_000,
  });

  return (
    <>
      <h1>Debounced Search</h1>

      <section>
        <label htmlFor="search">Search : </label>
        <input type="text" placeholder="Search..." id='search' value={query} onChange={(e) => setQuery(e.target.value)} />
      </section>

      <section>
        <h2>Search Query : {query}</h2>
        <h2>Debounced Query : {debouncedQuery}</h2>
      </section>

      {isError && <p>{error.message}</p>}
      {isPending && debouncedQuery !== '' && <p>Loading...</p>}

      {data &&
        (
          <>
            {data.products.length === 0 ?
              (<p>No results found</p>)
              :
              (<ul>
                {data.products.map((product) => (
                  <li key={product.id}>{product.title}</li>
                ))}
              </ul>)
            }
          </>
        )
      }
    </>
  )
}

export default App;
