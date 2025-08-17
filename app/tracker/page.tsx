"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Tracker() {
  const { data: session } = useSession();
  const router = useRouter();
  const [quotations, setQuotations] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!session) {
      router.push("/login");
      return;
    }

    const fetchQuotations = async () => {
      try {
        const res = await fetch("/api/quotations");
        const data = await res.json();
        setQuotations(data);
      } catch (error) {
        console.error("Error fetching quotations:", error);
      }
    };

    fetchQuotations();
  }, [session, router]);

  const filteredQuotations = filter === "all" 
    ? quotations 
    : quotations.filter(q => q.status === filter);

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/quotations/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setQuotations(prev =>
          prev.map(q => (q._id === id ? { ...q, status } : q))
        );
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  if (!session) return null;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Quotation Tracker</h1>
      
      <div className="mb-6">
        <label className="mr-2">Filter by status:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="cancelled">Cancelled</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr>
              <th className="py-2 px-4 border">Date</th>
              <th className="py-2 px-4 border">Customer</th>
              <th className="py-2 px-4 border">Subject</th>
              <th className="py-2 px-4 border">Amount</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredQuotations.map((quotation) => (
              <tr key={quotation._id}>
                <td className="py-2 px-4 border">
                  {new Date(quotation.date).toLocaleDateString()}
                </td>
                <td className="py-2 px-4 border">{quotation.customerName}</td>
                <td className="py-2 px-4 border">{quotation.subject}</td>
                <td className="py-2 px-4 border">
                  {quotation.items
                    .reduce((sum: number, item: any) => sum + (item.amount || 0), 0)
                    .toFixed(2)}
                </td>
                <td className="py-2 px-4 border">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      quotation.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : quotation.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : quotation.status === "cancelled"
                        ? "bg-red-100 text-red-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {quotation.status}
                  </span>
                </td>
                <td className="py-2 px-4 border">
                  <div className="flex space-x-2">
                    <Link
                      href={`/api/download?path=${encodeURIComponent(quotation.pdfPath)}`}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Download
                    </Link>
                    <select
                      value={quotation.status}
                      onChange={(e) => updateStatus(quotation._id, e.target.value)}
                      className="border rounded text-sm p-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}