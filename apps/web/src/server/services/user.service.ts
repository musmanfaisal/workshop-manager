type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const todos: Todo[] = [
  { id: 1, title: "Sketch workshop agenda", completed: false },
  { id: 2, title: "Book venue", completed: true },
  { id: 3, title: "Send attendee reminders", completed: false },
  { id: 4, title: "Print name tags", completed: false },
];

export function getRandomTodo(): Todo {
  const i = Math.floor(Math.random() * todos.length);
  return todos[i]!;
}
