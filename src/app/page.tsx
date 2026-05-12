import AuditForm from "../components/AuditForm";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <Hero />
      <AuditForm />
    </main>
  );
}