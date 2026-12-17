# Business Workflows

## Retail Sales Workflow
1. Cashier scans product barcode or selects item in POS (`/cashier/pos`).
2. If product tracks Serial/IMEI, Cashier scans unit serial/IMEI.
3. Payment collected via Cash, ZAAD, eDahab, or Bank Transfer.
4. Receipt generated and warranty activated automatically.

## Wholesale Sales Workflow
1. Sales Person creates a Quotation (`/sales/quotations`) with wholesale pricing and bulk discounts.
2. Approved quotation converts to a Wholesale Order (`/sales/wholesale-orders`).
3. Cashier or Manager issues A4 Invoice and records full, partial, or credit payment.
4. Remaining balance is tracked under Debts & Credit until settled.
