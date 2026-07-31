import Sidebar from "./Sidebar";
import Header from "./Header";

interface Props {
  children: React.ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <main className="flex flex-1 flex-col">
        <Header />

        <section className="flex-1 overflow-y-auto p-8">{children}</section>
      </main>
    </div>
  );
}
