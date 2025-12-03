# MedixPOS Features

> Complete feature list of MedixPOS - Professional Pharmacy Management System

---

## Table of Contents

- [Point of Sale (POS)](#point-of-sale-pos)
- [Inventory Management](#inventory-management)
- [Product Management](#product-management)
- [Batch Management](#batch-management)
- [Sales Management](#sales-management)
- [Purchase Management](#purchase-management)
- [Customer Management](#customer-management)
- [Supplier Management](#supplier-management)
- [Financial Management](#financial-management)
- [Reports & Analytics](#reports--analytics)
- [Human Resources](#human-resources)
- [Settings & Configuration](#settings--configuration)
- [Security Features](#security-features)
- [Data Management](#data-management)
- [Hardware Integration](#hardware-integration)
- [User Interface](#user-interface)

---

## Point of Sale (POS)

### Fast Checkout Experience

- **Quick Product Search** - Search by product name, barcode, or generic name instantly
- **Barcode Scanner Support** - USB barcode scanner integration for rapid item entry
- **Product Grid View** - Visual product selection with images and quick-add buttons
- **Keyboard Shortcuts** - Speed up checkout with customizable keyboard shortcuts (F1 for help)

### Cart Management

- **Quantity Adjustment** - Easy quantity modification with +/- buttons or direct input
- **Item-Level Discounts** - Apply percentage or fixed amount discounts per item
- **Cart-Level Discounts** - Apply overall discount to entire cart
- **Item Removal** - Quick remove items from cart
- **Cart Clear** - One-click cart clearing with confirmation

### Payment Processing

- **Multiple Payment Methods**
  - Cash with automatic change calculation
  - Card payments (Credit/Debit)
  - Mobile Banking (bKash, Nagad, etc.)
  - Credit/Due payments with customer account
- **Split Payments** - Accept multiple payment methods in single transaction
- **Payment Account Selection** - Choose which bank account to credit

### Hold & Recall Invoices

- **Park Invoice** - Save current cart to continue later
- **Add Notes** - Attach notes to held invoices
- **Quick Recall** - Retrieve held invoices from list
- **Multiple Holds** - Hold multiple invoices simultaneously

### Customer Integration

- **Quick Customer Search** - Find customers by name or phone
- **Loyalty Points Redemption** - Redeem accumulated points for discounts
- **Credit Sales** - Process sales on customer credit accounts
- **Customer Total Display** - Show customer purchase totals

### Receipt & Invoice

- **Thermal Receipt Printing** - Print professional receipts on thermal printers
- **Custom Receipt Format** - Configure receipt header, footer, and content
- **Invoice Number Generation** - Automatic unique invoice numbering
- **Duplicate Receipt** - Reprint receipts for past transactions

### Additional POS Features

- **Generic Substitution Dialog** - Suggest generic alternatives for branded medicines
- **Dual Pricing** - Show both MRP and selling price
- **Stock Validation** - Prevent sales of out-of-stock items
- **Expiry Validation** - Warn/block expired product sales

---

## Inventory Management

### Stock Overview

- **Real-Time Stock Levels** - Live inventory quantities updated with every transaction
- **Stock Valuation** - Total inventory value calculation
- **Low Stock Alerts** - Automatic notifications when stock falls below reorder level
- **Stock Movement History** - Track all stock ins and outs

### Stock Adjustments

- **Manual Adjustments** - Adjust stock for damage, theft, or corrections
- **Adjustment Types**
  - Damage/Expired
  - Theft/Loss
  - Stock Count Correction
  - Returned to Supplier
  - Other
- **Adjustment History** - Complete audit trail of all adjustments
- **Reason Tracking** - Mandatory reason documentation for adjustments

### Shelf Management (Planogram)

- **Shelf Location Tracking** - Assign shelf/aisle locations to products
- **Visual Shelf Layout** - See products organized by shelf
- **Location Search** - Find products by shelf location
- **Bulk Location Update** - Update multiple product locations at once

### Expiry Management

- **Expiry Date Tracking** - Track expiry dates for all batches
- **Expiry Alerts** - Notifications for products expiring soon (30/60/90 days)
- **Expiry Reports** - Detailed reports of expired and expiring stock
- **FEFO Support** - First Expired, First Out inventory management

### Damaged Goods Management

- **Record Damaged Items** - Track damaged or spoiled products
- **Damage Categories** - Categorize damage types
- **Write-Off Processing** - Remove damaged goods from inventory
- **Damage Reports** - Summary of damaged stock and value lost

---

## Product Management

### Product Catalog

- **Product Information**
  - Product name and generic name
  - SKU/Barcode
  - Category and subcategory
  - Manufacturer/Brand
  - Product strength/dosage
  - Description
- **Pricing Configuration**
  - Cost price (purchase price)
  - MRP (Maximum Retail Price)
  - Selling price
  - Wholesale price
  - Margin calculation

### Unit Configuration

- **Multiple Units** - Support for tablets, strips, boxes, bottles, etc.
- **Unit Conversion** - Automatic conversion (e.g., 10 tablets = 1 strip, 10 strips = 1 box)
- **Base Unit** - Define smallest sellable unit
- **Conversion Calculator** - Auto-calculate stock in different units

### Category & Unit Management

- **Product Categories** - Organize products by category
- **Unit Definitions** - Create custom units for products
- **Bulk Category Assignment** - Assign categories to multiple products

### Product Images

- **Image Upload** - Add product images
- **Gallery View** - View products with images in POS

---

## Batch Management

### Batch Tracking

- **Multiple Batches per Product** - Track same product from different batches
- **Batch Information**
  - Batch number
  - Manufacturing date
  - Expiry date
  - Quantity
  - Cost price
- **FIFO/FEFO Management** - Sell oldest/first-expiring batches first

### Batch Operations

- **Add New Batch** - Add batch during purchase or manually
- **Batch Transfer** - Transfer stock between batches
- **Batch History** - View complete batch transaction history
- **Batch Search** - Find products by batch number

### Batch Expiry

- **Expiry Dashboard** - Overview of batch expiry status
- **Color-Coded Status** - Visual indicators (green/yellow/red) for expiry
- **Expiring Soon Filter** - Filter batches by expiry timeframe
- **Expired Batch Handling** - Block or warn for expired batch sales

---

## Sales Management

### Sales Recording

- **Transaction History** - Complete record of all sales
- **Sales Details** - View items, quantities, prices, and discounts per sale
- **Search & Filter** - Find sales by date, customer, invoice number
- **Date Range Reports** - Sales summary for custom periods

### Invoice Management

- **Unique Invoice Numbers** - Auto-generated sequential invoice numbers
- **Invoice Prefix** - Configurable invoice prefix (e.g., INV-001)
- **Invoice Details** - Complete invoice with items, taxes, and totals
- **Invoice Reprint** - Reprint any past invoice

### Sales Returns

- **Easy Returns** - Process returns from sales history
- **Partial Returns** - Return specific items from an invoice
- **Return Reasons** - Document reason for return
- **Stock Restoration** - Automatic inventory adjustment on return
- **Refund Processing** - Process refunds to original payment method

### Sales Reports

- **Daily Sales Summary** - Total sales for the day
- **Sales by Product** - Which products are selling most
- **Sales by Customer** - Customer purchase patterns
- **Sales by Payment Method** - Breakdown by cash/card/mobile
- **Profit Analysis** - Gross profit per sale and period

---

## Purchase Management

### Purchase Orders

- **Create Purchase Order** - Generate POs for suppliers
- **PO Details**
  - Supplier information
  - Products and quantities
  - Unit prices
  - Expected delivery date
- **PO Status Tracking** - Track pending, received, partial orders

### Goods Receiving

- **Receive Shipments** - Record received inventory
- **Batch Creation** - Create batches for received products
- **Quantity Verification** - Match received vs ordered quantities
- **Cost Recording** - Record actual purchase costs

### Purchase Returns

- **Return to Supplier** - Process defective/expired returns
- **Return Documentation** - Record return reasons
- **Credit Notes** - Track supplier credits for returns
- **Stock Adjustment** - Automatic inventory deduction

### Purchase History

- **Purchase Records** - Complete purchase transaction history
- **Supplier Purchases** - View all purchases from a supplier
- **Purchase Reports** - Summary by period, supplier, or product
- **Cost Tracking** - Track cost price changes over time

---

## Customer Management

### Customer Database

- **Customer Profiles**
  - Name and contact information
  - Phone number and email
  - Address
  - Date of birth
  - Notes/medical history
- **Customer Search** - Quick search by name or phone
- **Customer Groups** - Group customers for bulk operations

### Purchase History

- **Customer Transactions** - View all purchases by customer
- **Spending Summary** - Total purchases and average order value
- **Favorite Products** - Most purchased items per customer
- **Purchase Frequency** - Customer visit patterns

### Loyalty Program

- **Points Accumulation** - Earn points on purchases (configurable rate)
- **Points Redemption** - Redeem points for discounts at POS
- **Points Balance** - Track customer points balance
- **Points History** - View points earned and redeemed

### Credit Management

- **Credit Accounts** - Enable credit purchases for customers
- **Credit Limit** - Set maximum credit amount per customer
- **Credit Due Days** - Configure payment terms
- **Outstanding Balance** - Track unpaid amounts
- **Credit Payments** - Record payments against credit balance

### Prescription Management

- **Prescription Records** - Store customer prescriptions
- **Prescription History** - View past prescriptions
- **Prescription Notes** - Add doctor/prescription notes
- **Linked Purchases** - Associate sales with prescriptions

---

## Supplier Management

### Supplier Database

- **Supplier Profiles**
  - Company name and contact person
  - Phone, email, and address
  - GST/Tax identification
  - Payment terms
  - Notes
- **Supplier Search** - Find suppliers quickly
- **Active/Inactive Status** - Manage supplier status

### Supplier Ledger

- **Payment Tracking** - Track payments to suppliers
- **Opening Balance** - Set initial outstanding amounts
- **Running Balance** - Real-time supplier balance
- **Payment History** - Complete payment record
- **Statement Generation** - Supplier account statements

### Supplier Payments

- **Record Payments** - Log payments to suppliers
- **Payment Methods** - Cash, bank transfer, cheque
- **Payment Notes** - Add payment references
- **Bank Account Selection** - Choose payment source

### Supplier Reports

- **Supplier Summary** - Overview of all suppliers
- **Outstanding Report** - Amounts owed to suppliers
- **Purchase Summary** - Purchases by supplier
- **Vendor Performance** - Supplier delivery and quality metrics

---

## Financial Management

### Bank Accounts

- **Multiple Accounts** - Manage cash, bank, and mobile banking accounts
- **Account Types**
  - Cash
  - Bank Account
  - Mobile Banking (bKash, Nagad, etc.)
- **Opening Balance** - Set initial balances
- **Account Status** - Active/Inactive accounts

### Account Transactions

- **Deposits** - Record money coming in
- **Withdrawals** - Record money going out
- **Transfers** - Transfer between accounts
- **Transaction History** - Complete account ledger

### Expense Tracking

- **Record Expenses** - Log business expenses
- **Expense Categories** - Categorize expenses (rent, utilities, etc.)
- **Expense Reports** - Summary by category and period

### Financial Reports

- **Cash Flow** - Money in vs money out
- **Account Balances** - Current balance all accounts
- **Payment Method Analysis** - Sales by payment type
- **Profit & Loss** - Revenue vs expenses summary

---

## Reports & Analytics

### Dashboard

- **Real-Time Metrics**
  - Today's sales and revenue
  - Number of transactions
  - Average order value
  - Low stock count
  - Expiring products count
- **Quick Actions** - Fast access to common tasks
- **Recent Sales** - Latest transactions list

### Dashboard Charts

- **Sales Trend Chart** - Sales over time (daily/weekly/monthly)
- **Hourly Sales Chart** - Sales by hour of day
- **Top Selling Products** - Best performing products chart
- **Payment Methods Chart** - Sales distribution by payment type
- **Revenue Distribution** - Revenue breakdown visualization
- **Inventory Status Chart** - Stock levels visualization

### Sales Reports

- **Sales Summary** - Total sales, returns, net sales
- **Sales by Product** - Product-wise sales breakdown
- **Sales by Category** - Category-wise performance
- **Sales by Customer** - Customer-wise analysis
- **Daily/Weekly/Monthly** - Time-based reports

### Inventory Reports

- **Stock Report** - Current stock levels and values
- **Stock Movement** - Inward and outward movements
- **Low Stock Report** - Products below reorder level
- **Expiry Report** - Expired and expiring products
- **Dead Stock Report** - Slow-moving inventory

### Advanced Analytics

- **Peak Hours Analysis** - Identify busiest times
- **Profit Margin Report** - Margins by product/category
- **Customer RFM Analysis** - Recency, Frequency, Monetary segmentation
- **Vendor Performance** - Supplier analysis
- **Year-over-Year Comparison** - Compare periods
- **Slow-Moving Stock** - Identify stagnant inventory
- **Employee Performance** - Staff sales metrics

### Report Export

- **PDF Export** - Professional formatted reports
- **Excel Export** - Spreadsheet for analysis
- **CSV Export** - Raw data export
- **Print Reports** - Direct printing option

---

## Human Resources

### Employee Management

- **Employee Profiles**
  - Personal information
  - Contact details
  - Role assignment
  - Employment date
- **Role-Based Access** - Assign permissions by role
- **Employee Status** - Active/Inactive employees

### Attendance Tracking

- **Check-In/Check-Out** - Record daily attendance
- **Attendance History** - View attendance records
- **Late/Early Tracking** - Track attendance anomalies
- **Attendance Reports** - Monthly attendance summary

### Salary Management

- **Salary Configuration** - Set employee salaries
- **Salary Components** - Basic, allowances, deductions
- **Payroll Processing** - Generate monthly payroll
- **Salary Payments** - Record salary disbursements
- **Payment History** - Salary payment records

### Leave Management

- **Leave Requests** - Employees can request leave
- **Leave Approval** - Manager approval workflow
- **Leave Balance** - Track remaining leave days
- **Leave Types** - Sick, casual, annual, etc.

---

## Settings & Configuration

### Business Information

- **Store Name** - Set pharmacy name
- **Address & Contact** - Business address, phone, email
- **Logo Upload** - Custom logo for receipts
- **Tax Information** - GST/VAT registration

### POS Settings

- **Default Payment Method** - Set default payment option
- **Quick Add Products** - Configure quick-add items
- **POS Layout** - Grid vs list view preference
- **Sound Notifications** - Enable/disable sounds

### Invoice & Receipt Settings

- **Invoice Prefix** - Customize invoice numbers
- **Receipt Header** - Custom header text
- **Receipt Footer** - Custom footer text/promotions
- **Receipt Width** - 58mm or 80mm thermal paper
- **Print Options** - Auto-print, copies, etc.

### Inventory Settings

- **Low Stock Threshold** - Default reorder level
- **Stock Alerts** - Enable/disable notifications
- **Negative Stock** - Allow or prevent negative inventory
- **FIFO/FEFO Mode** - Inventory management method

### Pricing & Discounts

- **Currency Symbol** - Configure currency (৳, $, etc.)
- **Decimal Places** - Price decimal precision
- **Tax Rate** - Default tax percentage
- **Discount Limits** - Maximum discount allowed

### Customer Settings

- **Loyalty Points Rate** - Points per currency unit
- **Points Expiry** - Points validity period
- **Default Credit Terms** - Payment days

### Notification Settings

- **Low Stock Alerts** - Stock notifications
- **Expiry Alerts** - Expiring product notifications
- **Days Before Expiry** - Alert threshold (30/60/90 days)
- **System Notifications** - Enable/disable alerts

### Hardware Settings

- **Printer Configuration** - Select receipt printer
- **Barcode Scanner** - Configure scanner settings
- **Cash Drawer** - Cash drawer integration
- **Test Connections** - Verify hardware setup

---

## Security Features

### User Authentication

- **Secure Login** - Username and password authentication
- **Password Hashing** - bcrypt with 12 rounds
- **Session Management** - Automatic timeout on inactivity
- **Login Attempts** - Lock after failed attempts

### Role-Based Access Control

- **Predefined Roles**
  - Administrator - Full access
  - Manager - Most features except user management
  - Cashier - POS and limited views
  - Inventory Manager - Stock management only
  - Viewer - Read-only access
- **Permission Matrix** - Granular permissions per role
- **Feature Restrictions** - Hide unauthorized features

### Password Policies

- **Minimum Length** - Configurable minimum characters
- **Complexity Requirements** - Uppercase, numbers, special characters
- **Password Change** - Force change on first login
- **Password History** - Prevent reuse

### Audit Logging

- **Activity Tracking** - Log all user actions
- **Change History** - Track data modifications
- **Login/Logout Logs** - Session tracking
- **Audit Reports** - Review audit trail
- **Retention Period** - Configurable log retention

### Data Protection

- **Database Encryption** - Encrypted SQLite database
- **Secure Storage** - Credentials in system keychain
- **Local Data** - All data stored locally, no cloud dependency

### License Protection

- **Hardware Binding** - License tied to machine ID
- **Online Validation** - Periodic license verification
- **Anti-Tampering** - Code obfuscation and protection
- **Offline Grace Period** - Work offline temporarily

---

## Data Management

### Bulk Import

- **Supported Entities**
  - Products
  - Customers
  - Suppliers
  - Categories
  - Units
  - Bank Accounts
- **File Formats** - CSV and JSON support
- **Template Download** - Get import templates
- **Validation** - Pre-import data validation
- **Error Reporting** - Detailed import error logs
- **Progress Tracking** - Import progress indicator

### Bulk Export

- **Export to Excel** - XLSX format
- **Export to CSV** - Plain CSV files
- **Export to PDF** - Formatted documents
- **Selective Export** - Choose columns to export
- **Filter Before Export** - Export filtered data

### Database Backup

- **Manual Backup** - Create backup on demand
- **Encrypted Backup** - Password-protected backup files
- **Backup Location** - Choose save location
- **One-Click Backup** - Simple backup process

### Database Restore

- **Restore from Backup** - Load previous backup
- **Encrypted Restore** - Restore password-protected backups
- **Data Verification** - Validate backup integrity
- **Complete Restoration** - Full database recovery

---

## Hardware Integration

### Receipt Printers

- **Thermal Printers** - 58mm and 80mm support
- **USB Connection** - Direct USB printer connection
- **Print Preview** - Preview before printing
- **Auto-Print** - Print receipts automatically
- **Test Print** - Verify printer setup

### Barcode Scanners

- **USB Scanners** - Plug-and-play support
- **Keyboard Mode** - Scanner as keyboard input
- **Quick Scan** - Instant product lookup
- **Batch Scanning** - Continuous scanning mode

### Cash Drawer

- **Automatic Open** - Open on sale completion
- **Manual Open** - Button to open drawer
- **Printer-Connected** - Via receipt printer
- **USB Direct** - Direct USB connection

---

## User Interface

### Modern Design

- **Material Design** - Clean, professional UI
- **Responsive Layout** - Adapts to window size
- **Consistent Styling** - Uniform look throughout

### Navigation

- **Sidebar Menu** - Quick access to all modules
- **Breadcrumbs** - Know your location
- **Quick Actions** - Common tasks easily accessible
- **Search Everywhere** - Global search functionality

### Customization

- **Theme Support** - Light and dark themes
- **Table Columns** - Show/hide table columns
- **Page Sizes** - Configure items per page
- **Sort & Filter** - Customizable data views

### Guided Tours

- **Onboarding Wizard** - First-time setup guide
- **Feature Tours** - Interactive feature explanations
- **Help Tooltips** - Contextual help throughout
- **Tour Button** - Restart tours anytime

### Notifications

- **In-App Notifications** - Bell icon with alerts
- **Toast Messages** - Success/error feedback
- **Stock Alerts** - Low stock notifications
- **Expiry Alerts** - Expiring product warnings

### Pagination & Tables

- **Smart Pagination** - Navigate large datasets
- **Sortable Columns** - Click to sort
- **Searchable Tables** - Filter table data
- **Export Options** - Export visible data

---

## System Requirements

### Minimum Requirements

- **Operating System**: Windows 10/11 (64-bit)
- **RAM**: 4GB
- **Storage**: 500MB free space
- **Display**: 1280x720 resolution

### Recommended Requirements

- **Operating System**: Windows 11 (64-bit)
- **RAM**: 8GB or more
- **Storage**: 1GB free space (SSD preferred)
- **Display**: 1920x1080 resolution

### Network Requirements

- Internet required only for:
  - License activation (one-time)
  - License validation (periodic)
  - Software updates

---

## Technical Specifications

### Built With

- **Framework**: Electron 36.x
- **Frontend**: React 19 + TypeScript
- **UI Library**: Material-UI (MUI) v6
- **Database**: SQLite with Drizzle ORM
- **Build Tool**: Electron-Vite

### Data Storage

- **Local Database**: SQLite (encrypted)
- **Configuration**: Local storage
- **Credentials**: System keychain (Keytar)
- **Logs**: Structured JSON logging

### Updates

- **Auto-Update**: Automatic update detection
- **GitHub Releases**: Update source
- **Background Download**: Non-intrusive updates
- **Rollback Support**: Version management

---

## Support

For technical support, feature requests, or bug reports:

- **Email**: support@johuniq.tech
- **Documentation**: `/documentation` folder

---

## License

MedixPOS is proprietary commercial software.

- Valid license key required for operation
- Per-installation licensing
- Hardware-bound activation
- No source code rights granted

Copyright © 2025 Johuniq. All rights reserved.
