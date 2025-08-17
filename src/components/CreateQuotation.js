import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function CreateQuotation() {
  const [formData, setFormData] = useState({
    customerName: "",
    location: "",
    subject: "",
    items: [{ description: "", quantity: 1, price: 0, amount: 0 }],
    terms: { delivery: false, vat: false },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;

    const quotationRef = doc(db, "quotations", Date.now().toString());
    await setDoc(quotationRef, {
      ...formData,
      userId: user.uid,
      date: new Date().toISOString(),
    });
    alert("Quotation Saved!");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      {/* Form fields go here (similar to earlier example) */}
      <button type="submit" className="bg-green-500 text-white p-2 rounded">
        Save Quotation
      </button>
    </form>
  );
}