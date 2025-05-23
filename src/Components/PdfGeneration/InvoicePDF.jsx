import React from 'react';
import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
} from '@react-pdf/renderer';
import logo from '../../assets/logo.png';

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#eaeaea',
    paddingTop: 40,
    paddingHorizontal: 35,
    paddingBottom: 100,
    fontSize: 12,
    fontFamily: 'Helvetica',
    position: 'relative',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  leftColumn: {
    width: '50%',
    flexDirection: 'column',
  },
  rightColumn: {
    width: '50%',
    textAlign: 'right',
  },
  logo: {
    width: 100,
    marginBottom: 10,
  },
  sectionLabel: {
    fontWeight: 'bold',
    marginTop: 4,
  },
  idRow: {
    textAlign: 'right',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#0097a7',
    color: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  col: { width: '18%', textAlign: 'center' },
  wideCol: { width: '28%', textAlign: 'left' },
  totalsSection: {
    marginTop: 30,
    alignSelf: 'flex-end',
    width: '45%',
  },
  dividerLine: {
    height: 1,
    backgroundColor: '#0097a7',
    width: '50%',
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  totalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  totalBox: {
    backgroundColor: '#0097a7',
    color: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 10,
    textAlign: 'right',
    fontWeight: 'bold',
    marginTop: 12,
  },
  noteSection: {
    marginTop: 40,
    paddingRight: 20,
  },
  amountWords: {
    marginTop: 30,
    fontSize: 11,
  },
  bottomNote: {
    position: 'absolute',
    bottom: 60,
    left: 35,
    right: 35,
    textAlign: 'left',
    fontSize: 10,
    color: 'red',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 35,
    right: 35,
    borderTopWidth: 1,
    borderColor: '#0097a7',
    paddingTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 10,
    color: '#000',
  },
});

const InvoicePDF = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.leftColumn}>
          <Image src={logo} style={styles.logo} />
          <Text style={styles.sectionLabel}>RESTAURENT NAME:</Text>
          <Image src={logo} style={styles.logo} />
          <Text style={styles.sectionLabel}>RESTAURENT ID:</Text>
          <Text>{data.restaurantID}</Text>
          <Text style={styles.sectionLabel}>OWNER NAME:</Text>
          <Text>{data.ownerName}</Text>
          <Text style={styles.sectionLabel}>MOB NO.:</Text>
          <Text>{data.mobile}</Text>
          <Text style={styles.sectionLabel}>EMAIL ID.:</Text>
          <Text>{data.email}</Text>
          <Text style={styles.sectionLabel}>ADDRESS:</Text>
          <Text>{data.address}</Text>
        </View>
        <View style={styles.rightColumn}>
          <Text style={{ color: '#0097a7' }}>
            INVOICE NO: <Text style={{ }}>{data.invoiceNumber}</Text>
          </Text>
          <Text>Date: {data.date}</Text>
          <Text>PCMC Pune</Text>
          <Text>Maharashtra - 411033</Text>
          <Text>support@ubsbill.com</Text>
          <Text>+91 911-211-3322</Text>
        </View>
      </View>

      {/* Restaurant ID */}
      <Text style={styles.idRow}>RESTAURENT ID. {data.restaurantId}</Text>

      {/* Table */}
      <View style={styles.tableHeader}>
        <Text style={styles.wideCol}>Description / Product</Text>
        <Text style={styles.col}>Amount</Text>
        <Text style={styles.col}>GST</Text>
        <Text style={styles.col}>TOTAL GST</Text>
        <Text style={styles.col}>Total</Text>
      </View>
      <View style={styles.tableRow}>
        <Text style={styles.wideCol}>UBS-POS / RESTAURENT</Text>
        <Text style={styles.col}>₹{data.amount}</Text>
        <Text style={styles.col}>18%</Text>
        <Text style={styles.col}>₹{data.gst}</Text>
        <Text style={styles.col}>₹{data.total}</Text>
      </View>

      {/* Divider before totals */}
      <View style={styles.dividerLine} />

      {/* Totals Section */}
      <View style={styles.totalsSection}>
        <View style={styles.totalsRow}>
          <Text>CGST</Text>
          <Text>9%</Text>
          <Text>₹{(data.amount * 0.09).toFixed(2)}</Text>
        </View>
        <View style={styles.totalsRow}>
          <Text>SGST</Text>
          <Text>9%</Text>
          <Text>₹{(data.amount * 0.09).toFixed(2)}</Text>
        </View>
        <View style={styles.totalBox}>
          <Text>TOTAL ₹{data.total}</Text>
        </View>
      </View>

      {/* Amount in Words */}
      <View style={styles.amountWords}>
        <Text>{data.amountInWords}</Text>
      </View>

      {/* Payment Warning - Bottom Fixed */}
      <View style={styles.bottomNote}>
        <Text>Payment will not refundable once</Text>
        <Text>payment made</Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text>www.ubsbill.com</Text>
        <Text>+91 911-211-6622</Text>
        <Text>info@ubsbill.com</Text>
      </View>
    </Page>
  </Document>
);

export default InvoicePDF;
