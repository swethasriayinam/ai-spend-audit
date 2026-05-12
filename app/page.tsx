import AuditForm from "./components/AuditForm";
import Hero from "./components/Hero";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <Hero />
        <AuditForm />
      </div>
    </main>
  );
}