export function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <span className="text-2xl">🥗</span>
        <span className="font-bold text-gray-900 text-lg">CaloAI</span>
      </div>
      <span className="text-sm text-gray-500">{today}</span>
    </header>
  );
}
