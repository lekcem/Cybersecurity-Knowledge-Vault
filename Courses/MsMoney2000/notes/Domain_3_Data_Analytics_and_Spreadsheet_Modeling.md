---
tags:
  - domain-3
  - excel
  - data-analytics
  - formulas
  - financial-modeling
  - break-even
---

# [[Domain 3 - Data Analytics & Spreadsheet Modeling]]

## Overview & Domain Mapping
This domain covers quantitative business analysis, financial spreadsheet modeling, formula construction, decision-support simulations, and performance metrics using spreadsheet tools like Microsoft Excel [28, 40, 56].

### Source Mapping
* **Lectures & Slides:** `ENTR2000- W5 (2026).pdf` [40], `ENTR2000_week 10_Accounting_Software_2026.pdf` [27, 28]
* **Course Notes & Practical Exercises:** `week 5 notes formatted.pdf` [36, 56], `week 7.pdf` [37, 71]

---

## Core Theoretical Concepts, Formula Syntax & Functions

### 1. Spreadsheet Architecture & Formula Construction
* **Grid Architecture:** Formed by intersecting columns (labeled with letters A, B, C...) and rows (labeled with numbers 1, 2, 3...) forming individual **cells** addressed by coordinate (e.g., `A1`, `B10`) [56].
* **Function Syntax Rules:** Every formula MUST begin with an equals sign (`=`), followed by the function name and arguments enclosed in parentheses [40].
  $$\text{Syntax: } =\text{FUNCTIONNAME}(\text{argument}_1, \text{argument}_2, \dots)$$
* **Arguments:** Can be individual cells (`A1`), continuous cell ranges (`A1:A20`), or literal values, separated by commas [41].

### 2. Fundamental Excel Functions
* **`SUM`:** Adds numerical values across ranges or discrete cells [42, 58].
  * Range: `=SUM(A2:A9)`
  * Arithmetic Combination: `=SUM(A2:A9)/5`
* **`AVERAGE`:** Calculates the arithmetic mean [41, 60]. Ignores text and blank cells.
  * Formula: `=AVERAGE(B1:B9)`
* **`COUNT` vs. `COUNTA`:**
  * `COUNT`: Counts cells containing *numerical data only* [42, 60].
  * `COUNTA`: Counts all *non-empty cells* regardless of data type [60].
* **`MAX` & `MIN`:** Identifies the highest (`MAX`) or lowest (`MIN`) value in a range [42, 43, 59].
* **`TRIM`:** Removes leading/trailing spaces from text strings (`=TRIM(A2)`) [60].

### 3. Conditional Logic & Advanced Summaries
* **`IF` Function:** Evaluates a logical condition and returns one value if TRUE, another if FALSE [43, 59].
  * Syntax: `=IF(condition, value_if_true, value_if_false)`
  * Example: `=IF(A2>=3, "Yes", "No")` [60]
  * **Nested `IF` Example (In-Class Assessment #2):**
    `=IF(J2>10, "Excellent", IF(J2>=5, "Good", "Bad"))` [37, 71]
* **`SUMIF` Function:** Sums cells matching a specific criteria [60].
  * Single-criteria: `=SUMIF(range, criteria, [sum_range])`
  * Example (Sales in Canada): `=SUMIF(B2:B701, "=Canada", J2:J701)` [60]
  * Example (Net Sales by Rep): `=SUMIF(L2:L61, "Kai Singh", O2:O61)` [37, 71]
* **`COUNTIF` Function:** Counts cells matching criteria [37, 71].
  * Example: `=COUNTIF(G2:G61, "Water Bottle")` [37, 71]

---

## Quantitative Business Simulations & Financial Formulas

### 1. Contribution Statement & Break-Even Analysis Formulas
Used for profit planning and scenario simulation (e.g., Fish Bois case study) [28, 29]:

1. **Contribution per Unit:**
   $$\text{Contribution per Unit} = \text{Selling Price} - \text{Variable Cost per Unit}$$
2. **Monthly Profit Equation:**
   $$\text{Profit} = (\text{Volume in Units} \times \text{Contribution per Unit}) - \text{Fixed Costs}$$
3. **Break-Even Volume (Units):**
   $$\text{Break-Even Units} = \left\lceil \frac{\text{Fixed Costs}}{\text{Contribution per Unit}} \right\rceil$$
4. **Break-Even Revenue (TT$):**
   $$\text{Break-Even Revenue} = \text{Break-Even Units} \times \text{Selling Price}$$
5. **Margin of Safety Percentage (%):**
   $$\text{Margin of Safety \%} = \frac{\text{Actual Units} - \text{Break-Even Units}}{\text{Actual Units}} \times 100$$
6. **Required Volume for Target Profit:**
   $$\text{Target Profit Units} = \frac{\text{Fixed Costs} + \text{Target Profit}}{\text{Contribution per Unit}}$$

### 2. Key Financial Performance Metrics
* **Gross Profit:** $\text{Revenue} - \text{Cost of Sales}$ [27]
* **Gross Margin %:** $\frac{\text{Gross Profit}}{\text{Revenue}} \times 100$ [27]
* **Net Profit Margin %:** $\frac{\text{Net Profit}}{\text{Revenue}} \times 100$ [27]
* **Current Ratio:** $\frac{\text{Current Assets}}{\text{Current Liabilities}}$ (Safety target $> 1.0$) [27]
* **Debt to Equity:** $\frac{\text{Total Liabilities}}{\text{Owners' Equity}}$ [27]
* **Debtor Days:** $\frac{\text{Accounts Receivable}}{\text{Credit Sales}} \times \text{Days in Period}$ [27]
* **Return on Investment (ROI %):** $\frac{\text{Net Profit}}{\text{Amount Invested}} \times 100$ [27]

---

## Cross-Domain Hub Links
* [[Domain 1 - ICT Infrastructure & Hardware/Software]]
* [[Domain 2 - Office Productivity Suites & Business Apps]]
* [[Domain 4 - Database Design, Relational Modeling & DBMS]]
* [[Domain 5 - Accounting Information Systems & Financial Control]]
* [[Domain 6 - Internet Networking, Social Strategy & Digital Ethics]]
* [[Master_Vault_Index]]
* [[Master_Reference_CheatSheet]]
