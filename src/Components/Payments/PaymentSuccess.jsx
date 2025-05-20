import React from 'react';

export default function PaymentSuccess() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Payment Successful 🎉</h1>
      <p style={styles.message}>Thank you for your payment. Your transaction has been completed successfully.</p>
    </div>
  );
}

const styles = {
  container: {
    marginTop: '100px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    color: '#2E7D32',
    padding: '20px',
    border: '2px solid #2E7D32',
    borderRadius: '10px',
    maxWidth: '400px',
    marginLeft: 'auto',
    marginRight: 'auto',
    backgroundColor: '#E8F5E9',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  message: {
    fontSize: '1.2rem',
  },
};
