import { useState } from "react";
import { Tab, Tabs } from "@mui/material";
import CreateQuotation from "../components/CreateQuotation";
import QuotationTracker from "../components/QuotationTracker";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="p-4">
      <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
        <Tab label="Create Quotation" />
        <Tab label="Quotation Tracker" />
      </Tabs>

      {activeTab === 0 && <CreateQuotation />}
      {activeTab === 1 && <QuotationTracker />}
    </div>
  );
}