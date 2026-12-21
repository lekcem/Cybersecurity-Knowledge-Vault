---
tags:
  - cheat-sheet
  - formulas
  - excel-functions
  - accounting-equations
  - database-queries
---

# [[Master Reference / Command / Formula Cheat-Sheet]]

## Quick Reference Summary
This master cheat-sheet aggregates all technical formulas, Excel syntax, accounting equations, SQL query types, database normal forms, and software classification matrices across ENTR 2000 [3, 13, 28, 40, 46, 68].

---

## 1. Microsoft Excel Formula & Function Reference

| Function Syntax | Category | Description | Practical Example |
| :--- | :--- | :--- | :--- |
| `=SUM(range)` | Math | Adds all numbers in range [42, 58] | `=SUM(A2:A9)` or `=SUM(A2:A9)/5` [58] |
| `=AVERAGE(range)` | Statistical | Arithmetic mean (ignores text/blanks) [41, 60] | `=AVERAGE(B1:B9)` [41] |
| `=COUNT(range)` | Statistical | Counts cells with numerical data [42, 60] | `=COUNT(A1:A50)` [60] |
| `=COUNTA(range)` | Statistical | Counts all non-empty cells [60] | `=COUNTA(A1:A50)` [60] |
| `=MAX(range)` | Statistical | Identifies maximum value [42, 59] | `=MAX(M2:M61)` [37, 71] |
| `=MIN(range)` | Statistical | Identifies minimum value [43, 59] | `=MIN(M2:M61)` [37, 71] |
| `=TRIM(text)` | Text | Removes leading/trailing spaces [60] | `=TRIM(A2)` [60] |
| `=IF(cond, val_t, val_f)` | Logical | Conditional evaluation [43, 59] | `=IF(A2>=3, "Yes", "No")` [60] |
| **Nested `IF`** | Logical | Multi-tier evaluation [37, 71] | `=IF(J2>10, "Excellent", IF(J2>=5, "Good", "Bad"))` [37, 71] |
| `=SUMIF(rng, crit, [sum_rng])` | Math/Logical | Conditional summation [60] | `=SUMIF(L2:L61, "Kai Singh", O2:O61)` [37, 71] |
| `=COUNTIF(rng, crit)` | Statistical/Logical | Conditional count [37, 71] | `=COUNTIF(G2:G61, "Water Bottle")` [37, 71] |

---

## 2. Financial Simulation & Break-Even Equations

| Metric / Scenario | Formula / Equation | Source Reference |
| :--- | :--- | :--- |
| **Contribution per Unit** | $\text{Price} - \text{Variable Cost per Unit}$ | [28] |
| **Monthly Profit** | $(\text{Units} \times \text{Contribution per Unit}) - \text{Fixed Costs}$ | [28] |
| **Break-Even Volume (Units)** | $\left\lceil \frac{\text{Fixed Costs}}{\text{Contribution per Unit}} \right\rceil$ | [28] |
| **Break-Even Revenue (TT$)** | $\text{Break-Even Units} \times \text{Selling Price}$ | [28] |
| **Margin of Safety %** | $\frac{\text{Actual Units} - \text{Break-Even Units}}{\text{Actual Units}} \times 100$ | [28] |
| **Target Profit Volume (Units)** | $\frac{\text{Fixed Costs} + \text{Target Profit}}{\text{Contribution per Unit}}$ | [28] |

---

## 3. Key Financial Performance Ratios

| Ratio Name | Formula | Target Benchmark / Meaning |
| :--- | :--- | :--- |
| **Gross Margin %** | $\frac{\text{Gross Profit}}{\text{Revenue}} \times 100$ | Percentage left after direct production costs [27] |
| **Net Profit Margin %** | $\frac{\text{Net Profit}}{\text{Revenue}} \times 100$ | Final profit retained per sales dollar [27] |
| **Current Ratio** | $\frac{\text{Current Assets}}{\text{Current Liabilities}}$ | Short-term liquidity (target $> 1.0$) [27] |
| **Debt to Equity** | $\frac{\text{Total Liabilities}}{\text{Owners' Equity}}$ | Leverage / proportion of debt financing [27] |
| **Debtor Days** | $\frac{\text{Receivables}}{\text{Credit Sales}} \times \text{Days}$ | Average days customers take to pay invoices [27] |
| **Return on Investment (ROI %)** | $\frac{\text{Net Profit}}{\text{Amount Invested}} \times 100$ | Yield generated on invested capital [27] |

---

## 4. Accounting Equations & Chart of Accounts Structure

### The Fundamental Equation:
$$\mathbf{\text{ASSETS}} = \mathbf{\text{LIABILITIES}} + \mathbf{\text{EQUITY}} \quad [13]$$

### Standard Chart of Accounts (COA) Numbering [22]:
* `1000–1999`: **Assets** (Cash, Bank, Receivables, Equipment) [13, 22]
* `2000–2999`: **Liabilities** (Accounts Payable, Credit Union Loans, Accruals) [13, 22]
* `3000–3999`: **Equity** (Capital Invested, Retained Earnings, Drawings) [13, 22]
* `4000–4999`: **Revenue** (Sales Income) [13, 22]
* `5000–5999`: **Cost of Goods Sold (COGS)** (Direct Materials, Feed, Packaging) [22, 26]
* `6000–6999`: **Operating Expenses** (Salaries, Rent, Utilities, Advertising) [22, 26]
* `7000–7999`: **Financing Expenses** (Loan Interest) [22, 26]

---

## 5. Database Objects, Query Types & Normalization Matrix

### Database Object Architecture [9, 46]:
* **Tables:** Structured row/column storage [9, 46].
* **Queries:** Data extraction and manipulation filters [9, 46].
* **Forms:** User interface screens for data entry [9, 46].
* **Reports:** Printable, formatted data summaries [9, 46].
* **Macros:** Automated process scripts [9, 46].

### Primary SQL Query Types [9, 46]:
* `SELECT`: Retrieves specific records matching search criteria [9, 46].
* `INSERT`: Adds new rows into a target table [9, 46].
* `UPDATE`: Modifies existing cell values in a table [9, 46].
* `DELETE`: Removes specified records from a table [9, 46].

### Database Normalization Summary [68]:
* **1NF:** Single atomic cell values; unique records established [68].
* **2NF:** In 1NF + no partial key dependencies (requires single-column PK) [68].
* **3NF:** In 2NF + no transitive functional dependencies (no non-key dependent on another non-key) [67, 68].

---

## Cross-Domain Hub Links
* [[Domain 1 - ICT Infrastructure & Hardware/Software]]
* [[Domain 2 - Office Productivity Suites & Business Apps]]
* [[Domain 3 - Data Analytics & Spreadsheet Modeling]]
* [[Domain 4 - Database Design, Relational Modeling & DBMS]]
* [[Domain 5 - Accounting Information Systems & Financial Control]]
* [[Domain 6 - Internet Networking, Social Strategy & Digital Ethics]]
* [[Master_Vault_Index]]
