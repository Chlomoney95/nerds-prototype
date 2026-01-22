import { supabase } from "./lib/supabaseclient";

export default async function Home() {
  const { data, error } = await supabase
    .from("type test")
    .select("*");

  console.log("Supabase data:", data);
  console.log("Supabase error:", error);

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>NERDS App by Chloe 🚀</h1>
      <p>Supabase connection test — check the console.</p>
    </main>
  );
}
