"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { PDFDownloadLink } from "@react-pdf/renderer";
import QuotationPDF from "@/components/QuotationPDF";

export default function CreateQuotation() {
  const { data: session } = useSession();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    customerName: "",
    location: "",
    subject: "",
    items: [{ description: "", brand: "", quantity: 1, price: 0, amount: 0 }],
    terms: {
      delivery: { enabled: false, value: "" },
      payment: { enabled: false, value: "" },
      vat: { enabled: false, value: 13 },
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index: number, field: string, value: string | number) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Calculate amount if quantity and price exist
    if (field === "quantity" || field === "price") {
      const quantity = Number(newItems[index].quantity) || 0;
      const price = Number(newItems[index].price) || 0;
      newItems[index].amount = quantity * price;
    }
    
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { description: "", brand: "", quantity: 1, price: 0, amount: 0 }],
    }));
  };

  const removeItem = (index: number) => {
    if (formData.items.length > 1) {
      const newItems = formData.items.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, items: newItems }));
    }
  };

  const toggleTerm = (term: string) => {
    setFormData(prev => ({
      ...prev,
      terms: {
        ...prev.terms,
        [term]: { ...prev.terms[term as keyof typeof prev.terms], enabled: !prev.terms[term as keyof typeof prev.terms].enabled },
      },
    }));
  };

  const handleTermChange = (term: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      terms: {
        ...prev.terms,
        [term]: { ...prev.terms[term as keyof typeof prev.terms], value },
      },
    }));
  };

  if (!session) {
    router.push("/login");
    return null;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Create Quotation</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">Items</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th className="py-2 px-4 border">Description</th>
                <th className="py-2 px-4 border">Brand</th>
                <th className="py-2 px-4 border">Quantity</th>
                <th className="py-2 px-4 border">Price</th>
                <th className="py-2 px-4 border">Amount</th>
                <th className="py-2 px-4 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {formData.items.map((item, index) => (
                <tr key={index}>
                  <td className="border px-4 py-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleItemChange(index, "description", e.target.value)}
                      className="w-full p-1 border rounded"
                      required
                    />
                  </td>
                  <td className="border px-4 py-2">
                    <input
                      type="text"
                      value={item.brand}
                      onChange={(e) => handleItemChange(index, "brand", e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border px-4 py-2">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                      className="w-full p-1 border rounded"
                      min="1"
                    />
                  </td>
                  <td className="border px-4 py-2">
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => handleItemChange(index, "price", e.target.value)}
                      className="w-full p-1 border rounded"
                      min="0"
                      step="0.01"
                    />
                  </td>
                  <td className="border px-4 py-2">
                    {item.amount.toFixed(2)}
                  </td>
                  <td className="border px-4 py-2 text-center">
                    <button
                      onClick={() => removeItem(index)}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button
          onClick={addItem}
          className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Item
        </button>

        <h2 className="text-xl font-semibold mt-6 mb-4">Terms & Conditions</h2>
        <div className="space-y-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="delivery"
              checked={formData.terms.delivery.enabled}
              onChange={() => toggleTerm("delivery")}
              className="mr-2"
            />
            <label htmlFor="delivery" className="mr-2">Delivery</label>
            {formData.terms.delivery.enabled && (
              <input
                type="text"
                value={formData.terms.delivery.value}
                onChange={(e) => handleTermChange("delivery", e.target.value)}
                placeholder="Delivery terms"
                className="flex-1 p-2 border rounded"
              />
            )}
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="payment"
              checked={formData.terms.payment.enabled}
              onChange={() => toggleTerm("payment")}
              className="mr-2"
            />
            <label htmlFor="payment" className="mr-2">Payment</label>
            {formData.terms.payment.enabled && (
              <input
                type="text"
                value={formData.terms.payment.value}
                onChange={(e) => handleTermChange("payment", e.target.value)}
                placeholder="Payment terms"
                className="flex-1 p-2 border rounded"
              />
            )}
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="vat"
              checked={formData.terms.vat.enabled}
              onChange={() => toggleTerm("vat")}
              className="mr-2"
            />
            <label htmlFor="vat" className="mr-2">VAT (%)</label>
            {formData.terms.vat.enabled && (
              <input
                type="number"
                value={formData.terms.vat.value}
                onChange={(e) => handleTermChange("vat", e.target.value)}
                className="w-20 p-2 border rounded"
                min="0"
                max="100"
                step="0.01"
              />
            )}
          </div>
        </div>

        <div className="mt-8">
          <PDFDownloadLink
            document={
              <QuotationPDF
                data={formData}
                user={{
                  name: session.user?.name || "",
                  position: session.user?.position || "",
                  company: "Web Trading Concern Pvt. Ltd.",
                }}
              />
            }
            fileName={`${formData.date}_${formData.customerName}_WTCNepal.pdf`}
            className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600"
          >
            {({ loading }) => (loading ? "Preparing document..." : "Generate PDF")}
          </PDFDownloadLink>
        </div>
      </div>
    </div>
  );
}