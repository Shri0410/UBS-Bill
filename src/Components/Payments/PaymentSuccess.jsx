import React from 'react';
import InvoiceGenerator from '../PdfGeneration/InvoiceGenerator';
import "./PaymentStatus.css";
import Success from "../../assets/icons/2.png"

export default function PaymentSuccess() {
  return (
    <div className='status-container'>
      <img className='statusimg' src= {Success} alt='success'></img>
      <h1 className='status-title' >Payment Successful 🎉</h1>
      <p className='status-message '>Thank you for your payment. Your transaction has been completed successfully.</p>

       {/* <div>
        <h1 style={{ textAlign: 'center', marginTop: '20px' }}>UBS Bill</h1>
        <InvoiceGenerator userId={userId} />
      </div> */}
    </div>
  );
}
