import { Page, Text, View, Document, StyleSheet, Image } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
  },
  section: {
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    marginBottom: 5,
  },
  label: {
    width: 100,
    fontWeight: "bold",
  },
  value: {
    flex: 1,
  },
  table: {
    width: "100%",
    marginTop: 10,
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    borderBottomStyle: "solid",
    alignItems: "center",
    paddingVertical: 5,
  },
  tableColHeader: {
    width: "20%",
    fontWeight: "bold",
  },
  tableCol: {
    width: "20%",
  },
  terms: {
    marginTop: 20,
  },
  signature: {
    marginTop: 40,
    alignSelf: "flex-end",
  },
});

export default function QuotationPDF({ data, user }: { data: any; user: any }) {
  const totalAmount = data.items.reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
  const vatAmount = data.terms.vat.enabled
    ? totalAmount * (Number(data.terms.vat.value) / 100
    : 0;
  const grandTotal = totalAmount + vatAmount;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Web Trading Concern Pvt. Ltd.</Text>
          <Text style={{ textAlign: "center" }}>Quotation</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Quotation Details</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{new Date(data.date).toLocaleDateString()}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>To:</Text>
            <Text style={styles.value}>{data.customerName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Location:</Text>
            <Text style={styles.value}>{data.location}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Subject:</Text>
            <Text style={styles.value}>{data.subject}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Description</Text>
            <Text style={styles.tableColHeader}>Brand</Text>
            <Text style={styles.tableColHeader}>Quantity</Text>
            <Text style={styles.tableColHeader}>Price</Text>
            <Text style={styles.tableColHeader}>Amount</Text>
          </View>
          {data.items.map((item: any, index: number) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.tableCol}>{item.description}</Text>
              <Text style={styles.tableCol}>{item.brand || "-"}</Text>
              <Text style={styles.tableCol}>{item.quantity}</Text>
              <Text style={styles.tableCol}>{item.price?.toFixed(2)}</Text>
              <Text style={styles.tableCol}>{item.amount?.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.row}>
          <Text style={{ width: "80%", textAlign: "right" }}>Subtotal:</Text>
          <Text style={{ width: "20%", textAlign: "right" }}>{totalAmount.toFixed(2)}</Text>
        </View>
        {data.terms.vat.enabled && (
          <View style={styles.row}>
            <Text style={{ width: "80%", textAlign: "right" }}>
              VAT ({data.terms.vat.value}%):
            </Text>
            <Text style={{ width: "20%", textAlign: "right" }}>{vatAmount.toFixed(2)}</Text>
          </View>
        )}
        <View style={styles.row}>
          <Text style={{ width: "80%", textAlign: "right", fontWeight: "bold" }}>
            Total Amount:
          </Text>
          <Text style={{ width: "20%", textAlign: "right", fontWeight: "bold" }}>
            {grandTotal.toFixed(2)}
          </Text>
        </View>

        {Object.entries(data.terms).some(([_, value]: [string, any]) => value.enabled) && (
          <View style={styles.terms}>
            <Text style={styles.subtitle}>Terms & Conditions</Text>
            {data.terms.delivery.enabled && (
              <Text>- Delivery: {data.terms.delivery.value}</Text>
            )}
            {data.terms.payment.enabled && (
              <Text>- Payment: {data.terms.payment.value}</Text>
            )}
            {data.terms.vat.enabled && (
              <Text>- VAT: {data.terms.vat.value}% included</Text>
            )}
          </View>
        )}

        <View style={styles.signature}>
          <Text>Regards,</Text>
          <Text style={{ marginTop: 20 }}>_________________________</Text>
          <Text>{user.name}</Text>
          <Text>{user.position}</Text>
          <Text>{user.company}</Text>
        </View>
      </Page>
    </Document>
  );
}