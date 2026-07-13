import React from 'react';
import '../styles/PaymentSummary.css';

function PaymentSummary({ bills }) {
  const grossBillTotal = bills.reduce((accumulator, currentItem) => accumulator + currentItem.price, 0);
  const nhisSubsidy = grossBillTotal * 0.10; 
  const netPayableTotal = grossBillTotal - nhisSubsidy;

  const executeDischargePayment = () => {
    alert(`Redirecting to Central Bank of Nigeria / Remita gateway to process payment of ₦${netPayableTotal.toLocaleString('en-NG')}.`);
  };

  return (
    <div className="summary-card">
      <h2 className="summary-title">Financial Clearance & Outpatient Settlement</h2>
      
      <div className="pricing-ledger">
        <div className="ledger-row">
          <span>Gross Clinical Tariff</span>
          <span>₦{grossBillTotal.toLocaleString('en-NG')}</span>
        </div>

        <div className="ledger-row subsidy">
          <span>NHIS Government Subsidy (10%)</span>
          <span>- ₦{nhisSubsidy.toLocaleString('en-NG')}</span>
        </div>

        <hr className="ledger-divider" />

        <div className="ledger-row total-payable">
          <span>Net Out-of-Pocket Due</span>
          <span className="naira-highlight">₦{netPayableTotal.toLocaleString('en-NG')}</span>
        </div>

        <button 
          className="payment-action-btn"
          disabled={netPayableTotal === 0}
          onClick={executeDischargePayment}
        >
          {netPayableTotal === 0 ? "Account Fully Satisfied" : "Authorize Settlement & Discharge"}
        </button>
      </div>

      <div className="security-notice">
        ⚠️ Payment confirms final medical release clearance papers.
      </div>
    </div>
  );
}

export default PaymentSummary;
