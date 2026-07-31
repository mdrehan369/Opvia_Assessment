export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-5">
      <div>
        <h2 className="text-2xl font-semibold">Collections & Tags</h2>

        <p className="text-sm text-gray-500">Organize your design assets</p>
      </div>

      <input
        placeholder="Search assets..."
        className="w-72 rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
      />
    </header>
  );
}
