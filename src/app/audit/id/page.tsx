import { supabase } from "../../../lib/supabase";

export default async function AuditPage({
  params,
}: {
  params: { id: string };
}) {
  const { data } = await supabase
    .from("audits")
    .select("*")
    .eq("id", params.id)
    .single();

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-6">
        Shared Audit Report
      </h1>

      <pre className="bg-gray-100 p-6 rounded-xl overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}