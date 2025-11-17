import { useQuery } from '@tanstack/react-query';
import { todoAPI } from '../../api/todo';
import { TodoItem } from './TodoItem';
import { AddTodo } from './AddTodo';

export const TodoList = () => {
  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: todoAPI.getTodos,
  });

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-lg text-gray-600">Loading your todos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md">
          <div className="flex items-center justify-center mb-4">
            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-red-900 text-center mb-2">Error Loading Todos</h3>
          <p className="text-red-700 text-center">{error.message}</p>
        </div>
      </div>
    );
  }

  const completedCount = todos?.filter(todo => todo.completed).length || 0;
  const totalCount = todos?.length || 0;

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
          My Todos
        </h1>
        <p className="text-gray-600">
          {totalCount === 0 ? (
            "Start by adding your first todo!"
          ) : (
            <>
              {completedCount} of {totalCount} completed
              {completedCount === totalCount && totalCount > 0 && " 🎉"}
            </>
          )}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
        <AddTodo />
      </div>

      <div className="space-y-3">
        {todos && todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem key={todo._id} todo={todo} />
          ))
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="mx-auto h-24 w-24 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
              <svg className="h-12 w-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No todos yet</h3>
            <p className="text-gray-500">Add your first todo above to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};
