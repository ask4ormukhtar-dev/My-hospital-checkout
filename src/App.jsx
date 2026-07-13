import React, { useState } from 'react';
import PatientInvoice from './components/PatientInvoice';
import PaymentSummary from './components/PaymentSummary';
import './styles/App.css';

function App() {
  const [medicalBills, setMedicalBills] = useState([
    { id: 'tx-101', item: "Consultation (Consultant Paediatrician)", code: "MED-CON-04", price: 25000 },
    { id: 'tx-102', item: "Full Metabolic Panel (Lab Test)", code: "LAB-CHM-89", price: 18500 },
    { id: 'tx-103', item: "Intravenous Antibiotics & Disposables", code: "PHM-IV-112", price: 34200 },
    { id: 'tx-104', item: "Ward Admission Fee (Private Room / Night)", code: "WRD-PRI-02", price: 50000 }
  ]);

  const patientProfile = {
    fullname: "Muhammad Mukhtar",
    caseFileNumber: "HOSP/2026/0942",
    clinicalWard: "Male Medical Ward B",
    admissionDate: "10-07-2026"
  };

  const dischargeMedicalItem = (itemId) => {
    setMedicalBills(medicalBills.filter(bill => bill.id !== itemId));
  };

  return (
    <div className="hospital-app-container">
      <header className="hospital-header">
        <div className="header-logo-section">
          <span className="hospital-icon">🏥</span>
          <div>
            <h1>GreenValley Hospital</h1>
            <p>E-Billing & Patient Discharge Clearance Portal</p>
          </div>
        </div>
        <div className="portal-status">Secure Server Access</div>
      </header>

      <main className="checkout-workspace">
        <PatientInvoice 
          patient={patientProfile} 
          bills={medicalBills} 
          onRemoveItem={dischargeMedicalItem} 
        />
        <PaymentSummary 
          bills={medicalBills} 
        />
      </main>
    </div>
  );
}

export default App;
