import React from 'react';
import InvoiceGenerator from '../PdfGeneration/InvoiceGenerator';
import "./PaymentStatus.css"
import Failed from "../../assets/icons/3.png"

export default function PaymentFailed() {
  return (
    <div className='status-container'>
          <img className='statusimg' src= {Failed} alt='failed'></img>
          <h1 className='status-title' >Payment Failed</h1>
          <p className='status-message '>Unfortunately, your transaction could not be completed. Please try again or contact support.</p>
    
           {/* <div>
            <h1 style={{ textAlign: 'center', marginTop: '20px' }}>UBS Bill</h1>
            <InvoiceGenerator userId={userId} />
          </div> */}
        </div>
  );
}
