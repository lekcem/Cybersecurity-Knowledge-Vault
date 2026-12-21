---
tags:
  - domain-5
  - accounting
  - ais
  - general-ledger
  - financial-statements
  - fish-bois
---

# [[Domain 5 - Accounting Information Systems & Financial Control]]

## Overview & Domain Mapping
This domain details Accounting Information Systems (AIS), double-entry bookkeeping, ledger management, accounting cycles, automated financial control, and ERP systems, centered on the **Fish Bois** aquaponics case study [10, 11, 12].

### Source Mapping
* **Lectures & Labs:** `ENTR2000_week 10_Accounting_Software_2026.pdf` [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26]

---

## Core Theoretical Concepts & Financial Frameworks

### 1. The Fundamental Accounting Equation
Every accounting software and system is governed by one underlying equation [13]:
$$\mathbf{\text{ASSETS}} = \mathbf{\text{LIABILITIES}} + \mathbf{\text{EQUITY}}$$
* **Assets:** What the business owns or controls (Cash/Bank, Receivables, Equipment, Inventory) [13].
* **Liabilities:** What the business owes to external parties (Loans, Accounts Payable, Utility Bills) [13].
* **Equity:** The owners' residual claim on the business (Capital Invested + Accumulated Retained Profit - Owner Drawings) [13].

### 2. Cash Basis vs. Accrual Basis Accounting
* **Cash Basis:** Records revenue and expenses only when physical money enters or leaves the bank account. Simple, but conceals credit obligations [14].
* **Accrual Basis:** Records revenue when earned (invoiced) and expenses when incurred (bills received), regardless of cash timing. Mandatory for credit management [14, 21].

### 3. Double-Entry Bookkeeping & The Accounting Cycle
Software enforces double-entry rules: every transaction posts equal **Debits** and **Credits** [14].
* **The Full Accounting Cycle:**
  1. **Source Document** (Invoice, Receipt, Bank Transfer slip) [14]
  2. **Journal Entry** (Debits and Credits) [14]
  3. **General Ledger** (Balances categorized by account) [14]
  4. **Trial Balance** (Verifies total Debits = total Credits) [14]
  5. **Adjustments** (Depreciation, accruals) [14]
  6. **Financial Statements** (P&L, Balance Sheet, Cash Flow) [14]

---

## Case Study Mechanics: Fish Bois Aquaponics (Sangre Grande)
A local tilapia enterprise operated by two owners [12].

### Chart of Accounts (COA) Structure & Numbering Standard [22]:
* **1000s - Assets:** Bank Account, Accounts Receivable, Tilapia Equipment [13, 22]
* **2000s - Liabilities:** Credit Union Loan, Accounts Payable (AgroInputs Ltd), Accrued Utilities [13, 22, 26]
* **3000s - Equity:** Owners' Capital, Owners' Drawings [13, 26]
* **4000s - Revenue:** Tilapia Fillet Sales [13, 26]
* **5000s - Cost of Goods Sold (COGS):** Feed, Fingerlings, Packaging/Ice [26]
* **6000s - Operating Expenses:** Delivery Driver Wage, Ads, Phone/Data, Depreciation [26]
* **7000s - Financing Expenses:** Loan Interest [26]

### October 2026 Transaction Journal Highlights [13, 26]:
* **Owners deposit TT$30,000 capital:** Bank (+30,000) = Capital (+30,000) [13]
* **Credit Union Loan TT$10,000:** Bank (+10,000) = Loan (+10,000) [13]
* **Buy Tanks/Pumps TT$18,000:** Equipment (+18,000), Bank (-18,000) = Equity (0) [13]
* **Credit Sale 20lb tilapia (TT$1,100):** Receivables (+1,100) = Profit/Equity (+1,100) [13]
* **End-of-Month Trial Balance Validation:** Totaling **TT$40,000** [23, 24].

---

## AIS Architecture & 2026 Software Landscape
Inside accounting software, modular subsystems surround one General Ledger [17]:
1. **Sales & Receivables Module** (Invoicing, customer tracking, automated payment reminders) [18].
2. **Purchases & Payables Module** (Supplier bills, purchase orders) [18].
3. **Banking & Cash Reconciliation** (Bank statement import / live feeds matching transactions) [18].
4. **Receipt Capture & AI** (OCR scanning receipts for supplier, date, and tax amounts) [18].
5. **Inventory Module** (Stock tracking for feed and fish weight) [18].
6. **Reporting Engine** (One-click P&L, Balance Sheet, Cash Flow) [19, 20].

### Software Comparison Matrix [16, 22, 26]:
* **Micro-Business Packages:** Zoho Books, QuickBooks Online, Xero, Wave, Manager.io [21, 26].
* **Mid-Range / Enterprise Resource Planning (ERP):** Microsoft Dynamics 365 Business Central, Odoo ERP (modular architecture integrating accounting with HR, supply chain, CRM) [22].

---

## Cross-Domain Hub Links
* [[Domain 1 - ICT Infrastructure & Hardware/Software]]
* [[Domain 2 - Office Productivity Suites & Business Apps]]
* [[Domain 3 - Data Analytics & Spreadsheet Modeling]]
* [[Domain 4 - Database Design, Relational Modeling & DBMS]]
* [[Domain 6 - Internet Networking, Social Strategy & Digital Ethics]]
* [[Master_Vault_Index]]
* [[Master_Reference_CheatSheet]]
