import { useMutation, useQueryClient } from '@tanstack/react-query';
import { todoAPI } from '../../api/todo';
import type { Todo } from '../../api/todo';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface TodoItemProps {
  todo: Todo;
}

const editTodoSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

type EditTodoForm = z.infer<typeof editTodoSchema>;

export const TodoItem = ({ todo }: TodoItemProps) => {
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<EditTodoForm>({
    resolver: zodResolver(editTodoSchema),
    defaultValues: {
      title: todo.title,
      description: todo.description || '',
    },
  });

  const toggleMutation = useMutation({
    mutationFn: () => todoAPI.toggleTodo(todo._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: { title: string; description?: string }) => 
      todoAPI.updateTodo(todo._id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      setIsEditing(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => todoAPI.deleteTodo(todo._id),
    onMutate: () => {
      setIsDeleting(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
    onError: () => {
      setIsDeleting(false);
    },
  });

  const onEditSubmit = (data: EditTodoForm) => {
    updateMutation.mutate(data);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    reset({
      title: todo.title,
      description: todo.description || '',
    });
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-md p-5 border-2 border-indigo-200">
        <form onSubmit={handleSubmit(onEditSubmit)} className="space-y-3">
          <div>
            <input
              {...register('title')}
              type="text"
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              placeholder="Todo title"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <textarea
              {...register('description')}
              rows={2}
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
              placeholder="Description (optional)"
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="flex space-x-2">
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-all disabled:opacity-50"
            >
              {updateMutation.isPending ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </span>
              ) : (
                'Save'
              )}
            </button>
            <button
              type="button"
              onClick={handleCancelEdit}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium transition-all"
            >
              Cancel
            </button>
          </div>

          {updateMutation.isError && (
            <p className="text-red-500 text-xs text-center">
              Failed to update todo. Please try again.
            </p>
          )}
        </form>
      </div>
    );
  }

  return (
    <div
      className={`group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border-2 ${
        todo.completed ? 'border-green-200 bg-green-50/30' : 'border-gray-100'
      } ${isDeleting ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 pt-1">
          <button
            onClick={() => toggleMutation.mutate()}
            disabled={toggleMutation.isPending}
            className={`h-6 w-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
              todo.completed
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 hover:border-indigo-500'
            } disabled:opacity-50`}
          >
            {todo.completed && (
              <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold transition-all duration-200 ${
              todo.completed
                ? 'line-through text-gray-400'
                : 'text-gray-900'
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p
              className={`mt-1 text-sm transition-all duration-200 ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-600'
              }`}
            >
              {todo.description}
            </p>
          )}
          <div className="mt-2 flex items-center space-x-2 text-xs text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{new Date(todo.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex-shrink-0 flex space-x-2">
          <button
            onClick={() => setIsEditing(true)}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg"
            title="Edit todo"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg disabled:opacity-50"
            title="Delete todo"
          >
            {deleteMutation.isPending ? (
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
