const menuItems = ["Assets", "Collections", "Tags", "Settings"];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-gray-200 bg-white p-6">
      <h1 className="text-2xl font-bold text-gray-800">Design Library</h1>

      <nav className="mt-10 flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item}
            className="rounded-lg px-4 py-3 text-left transition hover:bg-gray-100"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
