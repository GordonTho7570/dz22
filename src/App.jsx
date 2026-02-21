import { useQuery } from '@tanstack/react-query'

const fetchTodos = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos')
  if (!res.ok) throw new Error('Ошибка при загрузке')
  return res.json()
}

function App() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  })

  if (isLoading) return <div>Загрузка...</div>
  if (isError) return <div>Ошибка: {error.message}</div>

  return (
    <div style={{ padding: '20px' }}>
      <h1>Список дел (React Query)</h1>
      <ul>
        {data.slice(0, 10).map((todo) => (
          <li key={todo.id}>
            {todo.completed ? '✅' : '❌'} {todo.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App