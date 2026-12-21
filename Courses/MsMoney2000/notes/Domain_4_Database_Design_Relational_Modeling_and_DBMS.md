---
tags:
  - domain-4
  - database
  - ms-access
  - erd
  - normalization
  - sql
  - data-dictionary
---

# [[Domain 4 - Database Design, Relational Modeling & DBMS]]

## Overview & Domain Mapping
This domain focuses on Database Management Systems (DBMS), entity-relationship modeling, relational database construction, data normalization, SQL query structures, and metadata management [3, 45, 62].

### Source Mapping
* **Lectures & Slides:** `ENTR2000- W3 (2026).pdf` [3], `ENTR2000- W6 (2026).pdf` [9, 45, 47, 48]
* **Course Notes:** `Week 3 Notes.pdf` [49], `week 6 notes formatted.pdf` [62, 63, 64, 68]

---

## Core Technical Breakdowns & Database Concepts

### 1. Database Management Systems (DBMS) & MS Access
Microsoft Access is a desktop DBMS combining relational database engines with visual form and report designers [45, 62].

### 2. Core Database Objects
* **Tables:** Primary objects storing raw data structured in rows (records/tuples) and columns (fields/attributes) [9, 46]. Each column must have a unique field name and specified data type [62].
* **Queries:** SQL-based search tools that extract, sort, and filter data across one or more tables based on user criteria [9, 46].
  * **Query Types:** `SELECT` (retrieve data), `INSERT` (add records), `UPDATE` (modify records), `DELETE` (remove records) [9, 46].
* **Forms:** Custom Graphical User Interface (GUI) screens designed for live data entry, record editing, and navigation [9, 46, 63].
* **Reports:** Desktop database objects used for formatting, calculating, summarizing, and printing selected record sets [9, 46].
* **Macros:** Mini-programming constructs that automate series of commands (e.g., opening forms, filtering records, executing calculations) [9, 46].

### 3. Relational Keys & Constraints
* **Primary Key (PK):** A single column value uniquely identifying each record in a table [47, 65].
  * *Attributes:* Cannot be NULL, must be strictly unique, rarely changed, and required upon record insertion [65].
* **Composite Key:** A primary key composed of two or more combined columns necessary to establish unique identification [47, 66].
  * *Example:* `Full Name` + `Physical Address` combined when individual names repeat [48, 66].
* **Foreign Key (FK):** A field referencing the Primary Key of another table, establishing relational links [48, 66].
  * *Attributes:* Can contain duplicate values, can be NULL, enforces referential integrity across linked tables [66].

### 4. Entity-Relationship Diagrams (ERD) & Cardinality
* **Entities:** Represent business objects within system scope—people/roles (e.g., Student, Customer), tangible items (Product), or transactions (Order) [64].
* **Relationships:** Structural associations connecting two entities [67].
* **Cardinality:** Defines the numerical occurrences of one entity associated with another, rendered using crow's foot notation [67]:
  * **One-to-One ($1:1$)**
  * **One-to-Many ($1:N$)** (e.g., ONE Team has MANY Players) [67]
  * **Many-to-Many ($M:N$)** (decomposed into two $1:N$ relationships using a junction/bridge table) [30]

### 5. Database Normalization Rules
Normalization decomposes flat tables to eliminate data redundancy and prevent Insertion, Update, and Deletion Anomalies [48, 68]:
* **First Normal Form (1NF):**
  1. Each table cell must contain atomic (single) values [68].
  2. Each record must be unique [68].
* **Second Normal Form (2NF):**
  1. Must satisfy all 1NF rules [68].
  2. All non-key attributes must be fully dependent on the primary key (eliminates partial dependencies when using composite keys) [68].
* **Third Normal Form (3NF):**
  1. Must satisfy all 2NF rules [68].
  2. Has no transitive functional dependencies (no non-key column depends on another non-key column) [67, 68].

### 6. Database Design Life Cycle & Data Dictionary
* **Design Phases:** `Data Analysis` $\rightarrow$ `Conceptual Model` (business objects) $\rightarrow$ `Logical Model` (columns & attributes) $\rightarrow$ `Physical Model` (DBMS data types, sizes, keys) [68, 69, 70].
* **Data Dictionary:** A centralized repository of **metadata** (data about data), recording field names, data types, sizes, table locations, default values, access permissions, and field relationships [70].

---

## Cross-Domain Hub Links
* [[Domain 1 - ICT Infrastructure & Hardware/Software]]
* [[Domain 2 - Office Productivity Suites & Business Apps]]
* [[Domain 3 - Data Analytics & Spreadsheet Modeling]]
* [[Domain 5 - Accounting Information Systems & Financial Control]]
* [[Domain 6 - Internet Networking, Social Strategy & Digital Ethics]]
* [[Master_Vault_Index]]
* [[Master_Reference_CheatSheet]]
