import mongoose, { Document, Schema } from "mongoose";

export interface IQuotationItem {
  description: string;
  brand?: string;
  quantity?: number;
  price?: number;
  amount?: number;
}

export interface IQuotationTerms {
  delivery?: { enabled: boolean; value: string };
  payment?: { enabled: boolean; value: string };
  vat?: { enabled: boolean; value: number };
}

export interface IQuotation extends Document {
  userId: mongoose.Schema.Types.ObjectId;
  date: Date;
  customerName: string;
  location: string;
  subject: string;
  items: IQuotationItem[];
  terms: IQuotationTerms;
  status: "pending" | "approved" | "cancelled" | "closed";
  pdfPath: string;
  createdAt: Date;
}

const QuotationSchema: Schema = new Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, required: true },
  customerName: { type: String, required: true },
  location: { type: String, required: true },
  subject: { type: String, required: true },
  items: [
    {
      description: { type: String, required: true },
      brand: { type: String },
      quantity: { type: Number },
      price: { type: Number },
      amount: { type: Number },
    },
  ],
  terms: {
    delivery: { enabled: { type: Boolean, default: false }, value: { type: String } },
    payment: { enabled: { type: Boolean, default: false }, value: { type: String } },
    vat: { enabled: { type: Boolean, default: false }, value: { type: Number } },
  },
  status: {
    type: String,
    enum: ["pending", "approved", "cancelled", "closed"],
    default: "pending",
  },
  pdfPath: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Quotation || mongoose.model<IQuotation>("Quotation", QuotationSchema);