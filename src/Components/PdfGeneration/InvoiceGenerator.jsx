// components/InvoiceGenerator.jsx
import React, { useEffect, useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import InvoicePDF from './InvoicePDF';
import './Invoice.css';

// eslint-disable-next-line no-unused-vars
const fetchInvoiceData = async (userId) => {
  return {
    invoiceNumber: '2308-0001',
    restaurantId: 'YY/MM/0001',
    date: new Date().toLocaleString(),
    restaurantName: 'Green Dine',
    ownerName: 'Rahul Sharma',
    mobile: '+91 9876543210',
    email: 'contact@greendine.com',
    address: '123 Green St, Pune, Maharashtra',
    amount: 10000,
    gst: 1800,
    total: 11800,
    amountInWords: 'Eleven Thousand Eight Hundred Only',
  };
};

const InvoiceGenerator = ({ userId }) => {
  const [invoiceData, setInvoiceData] = useState(null);

  useEffect(() => {
    fetchInvoiceData(userId).then(setInvoiceData);
  }, [userId]);

  return (
    <div className="download-container">
      {invoiceData ? (
        <PDFDownloadLink
          document={<InvoicePDF data={invoiceData} />}
          fileName={`Invoice-${invoiceData.invoiceNumber}.pdf`}
          className="download-button"
        >
          {({ loading }) => (loading ? 'Preparing Invoice...' : 'Download Invoice')}
        </PDFDownloadLink>
      ) : (
        <p>Loading invoice data...</p>
      )}
    </div>
  );
};

export default InvoiceGenerator;
