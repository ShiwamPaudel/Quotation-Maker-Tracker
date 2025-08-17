import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import Navbar from "@/components/Navbar";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Welcome to Quotation Maker</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/create"
            className="bg-blue-500 text-white p-6 rounded-lg shadow-md hover:bg-blue-600 transition"
          >
            <h2 className="text-xl font-semibold mb-2">Create Quotation</h2>
            <p>Create a new quotation for your customers</p>
          </Link>
          <Link
            href="/tracker"
            className="bg-green-500 text-white p-6 rounded-lg shadow-md hover:bg-green-600 transition"
          >
            <h2 className="text-xl font-semibold mb-2">Quotation Tracker</h2>
            <p>Track all your quotations and their status</p>
          </Link>
        </div>
      </div>
    </div>
  );
}