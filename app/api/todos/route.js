import { NextResponse } from "next/server";

let todos = [
  { id: 1, text: "Səhər yeməyini hazırlamaq", completed: false },
  { id: 2, text: "Email-ləri yoxlamaq", completed: false },
  { id: 3, text: "Next.js project üzərində işləmək", completed: false },
  { id: 4, text: "Marketə getmək", completed: false },
  { id: 5, text: "Kod review etmək", completed: false },
  { id: 6, text: "Yaradıcılıq blokunu yazmaq", completed: false },
  { id: 7, text: "İdman etmək", completed: false },
  { id: 8, text: "Kitab oxumaq", completed: false },
  { id: 9, text: "Todo app UI təkmilləşdirmək", completed: false },
  { id: 10, text: "Yeni blog post yazmaq", completed: false },
];

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(req) {
  const data = await req.json();
  const newTodo = { id: Date.now(), text: data.text, completed: false };
  todos.push(newTodo);
  return NextResponse.json(newTodo, { status: 201 });
}

export async function DELETE(req) {
  const data = await req.json();
  todos = todos.filter((todo) => todo.id !== data.id);
  return NextResponse.json({ success: true });
}

export async function PATCH(req) {
  const data = await req.json();
  todos = todos.map((todo) =>
    todo.id === data.id ? { ...todo, completed: !todo.completed } : todo
  );
  return NextResponse.json({ success: true });
}
