import React from 'react';
import '../styles/PatientInvoice.css';

function PatientInvoice(props) {
  const { patient, bills, onRemoveItem } = props;

  return (
    <div className="invoice-card">
      <h2 className="section-title">Patient Encounter & Treatment Log</h2>
      
      <div className="patient-meta-grid">
        <div>
          <span className="meta-label">PATIENT NAME</span>
          <p className="meta-value">{patient.fullname}</p>
        </div>
        <div>
          <span className="meta-label">CASE FILE NO.</span>
          <p className="meta-value">{patient.caseFileNumber}</p>
        </div>
        <div>
          <span className="meta-label">CLINICAL LOCATION</span>
          <p className="meta-value">{patient.clinicalWard}</p>
        </div>
        <div>
          <span className="meta-label">ADMISSION DATE</span>
          <p className="meta-value">{patient.admissionDate}</p>
        </div>
      </div>

      <h3 className="subsection-title">Billed Medical Incidentals</h3>
      
      {bills.length === 0 ? (
        <div className="empty-invoice">
          <p>All items discharged. Patient accounts clear.</p>
        </div>
      ) : (
        <div className="bill-items-list">
          {bills.map((item) => (
            <div key={item.id} className="bill-item-row">
              <div className="bill-item-details">
                <p className="item-name">{item.item}</p>
                <span className="item-code">Tariff Code: {item.code}</span>
              </div>
              <div className="bill-item-actions">
                <span className="item-price">₦{item.price.toLocaleString('en-NG')}</span>
                <button 
                  className="discharge-item-btn" 
                  onClick={() => onRemoveItem(item.id)}
                  title="Remove item from current statement"
                >
                  Deduct
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PatientInvoice;
