---
title: "Accounting"
---

# Tax & Compliance
FlowFuse partners with external specialists to ensure global and domestic tax compliance.

| Category        | Responsibility / Provider                                          |   Frequency |
| ----------------| -------------------------------------------------------------------| -----------------------------|
| Payroll Tax     | Managed via Deel                                    | Per pay cycle
| Income Tax      | Tax Consultants (filing in all states with physical presence/nexus)| Annual / Quarterly
| Tax R&D Credit  | Tax Consultants (specialized study and filing)                     | Annual
| USA Sales Tax   | TBC                                                                | Monthly/Quarterly
| UK Sales Tax    | Calculated by FlowFuse and filled by third party (#monthly-uk-vat-filing-sop-taxually-submission)                                 | Quarterly
| Washington Excise Tax | Calculated and filled by FlowFuse  (#quarterly-washington-state-excise-taxes)                               | Quarterly
| California Sales and Use Tax (SaaS) | Calculated and filed by FlowFuse (#quarterly-california-sales-and-use-tax)                  | Quarterly (from 2027)

To find out the names of the providers, please visit our [vendor sheet](https://docs.google.com/spreadsheets/d/1ro77wy0cRK6gpzVv_iq4vpdmbdMq61X5-tTwI_F3hXM/edit?gid=0#gid=0). 

## Handling Payroll Tax Notices

Whenever we receive mail regarding Payroll Taxes, it must be submitted immediately to Deel for review and resolution. Do not email these documents to our Customer Success Manager (CSM); instead, upload them directly through the Deel platform using the automated system.

### How to Submit a Tax Notice in Deel
1. Locate the Notice: Access the document in our email. Download it as a high-quality PDF or image.
2. Navigate in Deel: Log into the Deel platform and go to the Payroll section.
3. Open Tax Documents: Select the Tax Documents tab, then click on the Tax Notices tab.
4. Upload: Click Add notice.
5. Review: Deel's platform will automatically scan the document and extract the key details (no manual data entry required). Verify that the pulled information looks correct.
6. Submit: Click Submit.
7. Tip for Image Quality: If you are uploading a photo instead of a digital PDF scan, ensure the image is perfectly clear and legible. High-quality uploads allow Deel's system to read the text accurately, which significantly speeds up the review process.

#### Track the Status
Once submitted, the notice status will update to Received.
* Expert Review: The notice goes directly to Deel's tax specialists, who will handle the resolution and provide guidance or next steps.
* CSM Updates: Our Deel CSM will keep us informed of any critical updates.
* Central Tracking: You can track the real-time status of the notice and any actions directly within the Deel dashboard—no need to dig through email threads.

## Bad Debt Process

An invoice should only be written off as bad debt if the client has already received and used FlowFuse products. Do not mark the invoice as paid or void it, as this would distort revenue numbers.
> ⚠️ Only write off as bad debt if the client has received and actively used the product. When in doubt, consult with the Finance team before proceeding.

### Steps

1. **In HubSpot**, navigate to the client's account and locate the specific invoice. On the invoice, click the three-dot menu and select **"Create credit memo"**. When creating the credit memo, set the reason to "Other" and manually enter "bad debt" in the description field. This ensures the credit memo is tied directly to the original invoice on the client's record.
2. **Email Zeni Accounting Team** at team@zeni.ai with the invoice number to notify them that the invoice is being written off as bad debt. You can also flag it in Slack as an additional notice, but the main notice should go out via email. 
4. **In QBO**, the Zeni accounting team will verify that the credit memo has been applied to the invoice — either automatically through the HubSpot sync or manually if it did not sync correctly.

## Brex Rewards

Monthly, redeem Brex reward points for cash via the [Brex Rewards dashboard](https://dashboard.brex.com/p/rewards?drawer=cashRedemption). The redeemed cash goes into the treasury account, where it's invested into T-bills.

## Tax Compliance Calendar


| Filing         | Deadline                                         | Owner |   Notes |
| ----------------| -------------------------------------------------------------------| -----------------------------| -------------|
|  Delaware Franchise Tax                                            | Jun 1 (40%) / Sep 1 (20%) / Dec 1 (20%) / Mar 1 (final + Annual Report) | Tax Consultant | Quarterly installments 
| Federal corporate income tax (Form 1120)                           | April 15 (annual)  | Tax Consultant | Extension via Form 7004 pushes filing to Oct 15; tax owed is still due Apr 15.
| R&D tax credit (Form 6765), filed with the 1120                    |  April 15 (annual, or Oct 15 if extended)| Tax Consultant | Can make election to apply the credit against payroll tax (vs. income tax) must be made on this return.
| California franchise tax (Form 100)                                | April 15 (Annual) | FlowFuse | $800 minimum tax; applies because FlowFuse does business in CA even though it's incorporated in DE. Pay through [link](https://www.ftb.ca.gov/pay/bank-account/index.asp). Enter California Entity ID that can be found in 1password.
| San Francisco business registration renewal + gross receipts tax   |  March 2 (annual) | Flowfuse/ Our accountants | Flowfuse alerts our accountants to prepare the documents for us to file 
| Washington State Excise Tax                                        |  Quarterly (end of April / July / Oct / Jan)     | Flowfuse BizOps | BizOps follows the steps provided below to calculate and submit excise taxes in time 
| California Sales and Use Tax (SaaS)                                |  Quarterly (Apr 30 / Jul 31 / Oct 31 / Jan 31), first return due Apr 30, 2027 | Flowfuse BizOps | Covers tax collected from California customers and use tax on the California share of our SaaS tools. Follow the steps below. Update the dates if CDTFA assigns a different filing frequency.

## Monthly UK VAT Filing SOP: Taxually Submission

### Phase 1: Set Up This Month's Workbook

1. **Duplicate last month's file** in [this Drive folder](https://drive.google.com/drive/folders/1oZmVkpkv7E2uawCjhzqIoWaaNoi3_M3W). Move the copy into a new folder named for the current month, and rename the file Taxually Monthly Data - [Month] 2026.
2. **Export Stripe invoices**: open the [Stripe invoices tab](https://dashboard.stripe.com/acct_1KJbS4J6VWAujNoL/invoices), click Export on the top right, set a *wide* date range (e.g. for April, use late March through early May) so you don't cut off invoices paid near a month boundary. Select **All Columns**, export in **UTC**.
3. **Import the export** into the new workbook you created in step 1 as a new sheet. Rename that sheet to the month (e.g. April 2026).
4. **Extend the helper columns**: scroll to the last used column, add 5 new columns. Go to last month's sheet, copy the 5 header names (highlighted green) from row 1, and paste into row 1 at the same position in this month's sheet. Copy the formulas from row 2 of those same 5 columns in last month's sheet, paste into row 2 here, then drag down to fill every row.

   - These 5 columns compute the GBP conversion and the VAT-inclusive Net/VAT split for each transaction. If you ever need to rebuild them from scratch, the formulas are:

     - **GBP Converted Sales** (Gross in GBP): `=IF(AY2="GB",ROUND(XLOOKUP(INT(P2),'GBP exchange rate'!D:D,'GBP exchange rate'!E:E,0,1)*AG2,2),0)`
     - **GBP Calc Tax** (VAT in GBP, backed out, not added on top): `=ROUND(IF(AND(AY2="GB",AM2=""),BC2-BC2/1.2,0),2)`
     - **GBP Net Sales**: `=BC2-BD2`
     - **USD Net (VAT back-out)**: `=IF(AND(AY2="GB",AM2=""),ROUND(AG2/1.2,2),AG2)`
     - **USD VAT (back-out)**: `=ROUND(AG2-BF2,2)`
   - *(Column letters: AY, AM, AG, P, assume Stripe's standard export order. Confirm they still point at Customer Address Country, Customer Tax ID, Amount Paid, and Paid At (UTC) before dragging down.)*
5. **Sanity-check the totals** look reasonable before moving on (roughly in line with prior months, no wildly implausible numbers).

### Phase 2: Clean the Raw Export

On the new monthly stripe exported sheet that is now renamed after the month of data you are analyzing,

- Step 1: Filter the "Customer Address Country" and choose only "GB" **+** "Paid At" column for any date that falls outside this month (this is why the export window was wider than the month itself). Delete those rows from the workbook
- Step 2: Remove the filter from the "Paid At" column and select all the remaining items.
- Step 2: Filter "Amount Paid" column for the 0 values and delete those rows
- Any sale to an **internal/test customer** (checked manually, no fixed rule currently, so this needs a human eye each month).
- Extra check: Review the sheet for any void, draft, or uncollectible (no payment was ever collected, which means no VAT liability, nothing to report) and delete those rows as well.

Once you've completed your check, what's left is this month's final UK sales dataset. (Basically anything under the column Customer Address Country = GB)

### Phase 3: Cross-Check Against HubSpot

Separately, check HubSpot for any deals closed-won that month with a UK-based account, as a cross-check against the Stripe list.

Review this [report](https://app-eu1.hubspot.com/reports-list/26586079/369512537/?search=closed%20won&sortOrder=ascending&sortBy=LAST_VIEWED_AT) and edit the dates on the report to see it for the month you're doing the analysis for.

Also worth a quick address/postcode glance rather than trusting the Country/Region field alone — we've caught multiple accounts (Cargill, Moderna, Nintendo, a Maastricht university) with a Country field that doesn't match their actual address.

### Phase 4: Update Exchange Rates

In the **GBP exchange rate** sheet, update the Start/End dates to cover this month (Excel/Sheets will pull the rates automatically). Set the start and end date a few days before/past the actual period end, to make sure a rate is available for the next business day after month-close.

### Phase 5: Populate "Your data"

In the "Your data" sheet, clear existing contents in columns **C–F** and **J** (keep A, B, G, H, I, K as pre-filled template defaults). Once the data is removed, fill it in with the following sources:

| **Column** | **Source** | **Notes** |
|:-:|:-:|:-:|
| **D** – VAT number | Paste from **"Customer Tax ID"** column from the stripe monthly data export sheet | Check every pasted value. If the "GB" prefix is missing (a recurring Excel-formatting glitch, especially with Pool Sentry), add it back manually. |
| **E** – Transaction date | Paste from **"Paid At"** column from the stripe monthly data export sheet | Format as DD-MM-YYYY (select column → Format → Number → Custom date and time). |
| **F** – Invoice number | Paste from **Number** column from the stripe monthly data export sheet | |
| **J** – Gross amount | Paste from **"Amount Paid"** column from the stripe monthly data export sheet | |

**Columns L (VAT Rate), M (Net amount), N (VAT amount)** should already have formulas that autofill down — but for reference, the logic is:

- **L2**: `=IF(D2="",0.2,0)`
- **M2**: `=IF(D2="",ROUND(J2/1.2,2),J2)`
- **N2**: `=J2-M2`

In words: if there's a VAT number in column D, it's a B2B reverse-charge sale (0% VAT, Net = Gross). If column D is blank, it's B2C -> UK VAT applies at 20%, backed *out* of the price actually charged (never added on top of it).

**Before moving on:**

- Confirm every row has data in every column A–N.
- **Never populate columns O–T** (Invoice date, Local currency, Exchange rate, or any "_local" amount column). These exist in the template but aren't part of Taxually's actual spec — populating them is what caused repeated "Exchange rate incorrect" rejections. Double check they're not just hidden; open the columns and visually confirm they're empty, since a hidden-but-populated column still uploads.
- Cross-check the row count in "Your data" against the row count of GB + paid rows in the raw month sheet, to catch anything missing.

### Phase 6: Create the Submission Copy & Submit

Duplicate the workbook within the same month's folder (File → Make a copy). Name it Taxually Monthly Data - [Month] 2026 (Submission). In this copy, **delete every sheet except "Your data"** -> this is the file that actually gets uploaded. Download this file as a excel file (.xlsx).

- Open [Taxually](https://www.taxually.com/), click on "Log In", click on "Cross Tax", fill out your sign-in details
- Click on "My Transaction" on the left-hand side, find the most recent month, and click on "Upload Data" and upload the Submission file you downloaded.
- Review for any errors. Click on "Generate Returns". 

**Deadline: the 8th of each month**, even though the actual UK VAT filing itself is quarterly.

### Known pitfalls (from real filing history)

- **Hidden ≠ empty.** Hiding columns O–T in the sheet you're working from doesn't stop their data going out when the file is passed along — a hidden column with data in it still submits.
- **FX values can look blank if the file is opened/saved outside Google Sheets.** The exchange rate lookups depend on a live Google Sheets function; opening the file in Excel or another tool can strip the cached numbers. Always do the exchange-rate step and final check from within Google Sheets itself.

### Fallback process: VAT Report → MTD Bridge

If Taxually is no longer in use, you can follow these steps above to create the document we need to upload your taxes to UK HMRC.

MTD Bridge operates on a quarterly basis so you'll need to have completed your monthly analysis above and summarize the totals together to be able to submit it through that platform.

1. Complete the "VAT Report tab" of each monthly workbook above with the numbers coming directly from the summary
   1. Calculate the VAT due on Sales -> Value is the sum of the Column BC "GBP Converted Gross" in each monthly
   2. Calculate Total Sales (exc) -> Value is the sum of the Column BE "GBP Net Sales"
2. Duplicate this [workbook](https://docs.google.com/spreadsheets/d/1NvaBfpZI0YppkMV6ono88GEYiDCRnJDv/edit?gid=1066211713#gid=1066211713) and create it for the quarter you are doing the submission for
3. Summarize the VAT due on Sales and Total Sales (exc) to get two complete numbers for the quarter.
4. Update them in the new worksheet you duplicated
5. Once the "VAT Report" tab is complete, copy the figures into the MTD 100% VAT Free Bridge program file for the actual HMRC submission

Download the software here <https://www.comsci.co.uk/100PcVatFreeBridge>

Watch the tutorial here <https://app.comsci.co.uk/doc/100PcVatFreeBridgeGuide/tutorial.html>

Once you open the software for the first time, it'll ask you some questions:

- Account Name: FlowFuse Inc.
- VAT Number: Get it from the HMRC website
- Flat Rate VAT Scheme: leave it unchecked.
- Look at 12 months from: January (THE YEAR YOUR ARE WORKING FROM)

1. Click on Data sources
2. Upload the file you prepared above.
3. Click on Prepare for the filing you're filling in
4. It should auto fill the fields. Verify the following:

- Box 1: VAT due on Sales
  - VAT due in reporting period on sales and other output
- Box 2: VAT due NI from EU
  - VAT due in reporting period on intra-community acquisitions of goods made in Northern Ireland from EU Member States -> **Always zero**
- Box 3: Total VAT due
  - Calculated automatically
- Box 4: VAT Reclaimable
  - VAT on all AP invoices -> **Always zero**
- Box 5: VAT to pay/claim
  - Calculated automatically
- Box 6: Total Sales (exc)
  - Total value of sales and other output excluding any VAT, only include sales within UK
- Box 7: Total Purchases (exc)
  - Total value of purchases and other input excluding any VAT, net value of purchases -> **Always zero**
- Box 8: Goods NI to EU (exc)
  - EU Sales through Northern Ireland only -> **Always zero**
- Box 9: Goods NI from EU (exc)
  - EU Purchases through Northern Ireland only -> **Always zero**

## Quarterly Washington State Excise Taxes
Find the previous quarter's worksheet to see what we submitted to the State. You can find them in this [drive](https://drive.google.com/drive/folders/1M6EC0R0RZKYYQyQcOu6D-Xn27ZtzJYD3?usp=drive_link)

### Collecting the data for the quarter
First off, find the filing from last quarter and duplicate the workbook.

**Stripe Data**
- Log into the Stripe Dashboard → Reporting (left sidebar). Click "Reports"
- Click "Balance Summary" and scroll down to find "Balance change from activity" — this is the report that matches the exact column structure Zeni used before (balance_transaction_id, gross, fee, net, reporting_category, etc.).
- Set the date range to your desired range and export the file.
- In the workbook that you duplicated, add the new data from Stripe in a new sheet.
- Filter the sheet for the "customer_address_country" for "US"
- Add column "State & non- US" to the right of customer_address_state. See how it got done in the previous filing for inspiration.
- Add formula in the new column you created =IF(AU2="","",IF(AU2="US",VLOOKUP(AT2,'Zip codes for states'!$A$2:$B$53,2,0),"Non US"))
- Review the output. If you see any "N/A" remaining, view "Customer Address State" column and manually copy the data to the "State & Non-US" column
- Add a month column in Month A similar to the previous workbook
- For any rows that you still have N/A, ask Claude to find the states and update the "zip code for states" sheet with the new information
- Redrag the formula in "State & non-US" column
- You should now have the full list of clients in WA. Filter for the quarter you are analyzing for in column A

**HubSpot Data**
You can create a report in HubSpot to find if there were any subscriptions closed in the State of Washington (WA). You can also ask Claude, if you have it connected, to double check if you've missed anything not tagged properly.

#### Submitting the excise tax
- Open https://secureaccess.wa.gov and sign-in. Login information stored in 1Password.
- Click on Business Licensing and Taxes (Department of Revenue)
- Click on Action Items. You should see the filing you need to complete
- Choose the following options "Retailing (B&O)", "Retail Sales", "Local City/County Sales Tax", and "Services & Other Activities". To be sure, have Claude analyze your revenue from the state you collected above and ask it to confirm which ones to select.
- For B&O Retailing -> You should fill in with the total amount from Stripe
- For Services & Other Activities -> You should fill in with the total amount from Hubspot
- For Retail Sales -> You should fill in with the total amount from Stripe
- For Local City/County Sales Tax -> Find the full address of your customers in Stripe and find their location code from this [website](https://webgis.dor.wa.gov/taxratelookup/SalesTax.aspx)
- Once you have the location codes, add them in to add the cities and fill in the amount respective to each city. You can find some of the codes in the previous quarter's document on previous clients.
- Review everything
- Pay with a credit card and submit
- Download the copies of your submissions and add them to the folder [here](https://drive.google.com/drive/folders/1M6EC0R0RZKYYQyQcOu6D-Xn27ZtzJYD3?usp=drive_link), in the respective quarter

## Quarterly California Sales and Use Tax
From January 1, 2027, California charges sales and use tax on SaaS and other digital software (SB 122). FlowFuse has nexus in California because we have employees there, so this affects us in two ways:

- **As a seller:** we charge California sales tax to customers billed to a California address.
- **As a buyer:** we pay use tax on the California share of the SaaS tools we buy. Our team is spread across many locations, so we only pay tax on the share used in California, not the full invoice.

Tracker: [California SaaS Tax Tracker](https://docs.google.com/spreadsheets/d/1hgfsMShD2RtDJQ2I-5i7X_U2iX8Xep5gyV2sbDLnkWs/edit) (tabs: Quarterly Filing, Vendor Spend, MPU Review). MPU letter template: [FlowFuse Blanket MPU Certificate (California)](https://docs.google.com/document/d/1_8n8XG6gstWcPZvVD40hkDDftVFNfSjT7EmqR3o-sUc/edit).

### One-time setup
1. **Register for a California seller's permit** through [CDTFA online registration](https://cdtfa.ca.gov/services/registration.htm). It is free and is usually issued right after you apply.
   - Have ready: EIN, California Secretary of State entity ID (in 1Password), officer details, mailing address, bank account, and a sales start date of January 1, 2027.
   - Save the CDTFA login and the seller's permit number in 1Password.
   - Note the filing frequency CDTFA assigns (quarterly or annual) and update the Tax Compliance Calendar above if it is not quarterly.
2. **Send a blanket MPU certificate to every vendor marked "Send MPU"** in the MPU Review tab of the tracker.
   - An MPU (multiple points of use) certificate tells the vendor not to charge California tax, because we will pay the California share ourselves.
   - Fill in the template with the vendor name and our permit number, have it signed, and email it as a PDF to the vendor's billing team with the cover email in the template.
   - It must reach the vendor before they bill us. Ask them to confirm it is on file, then set the MPU status in the tracker to Sent, then Confirmed.
3. **Charge California sales tax to California customers.** Add tax to invoices for customers billed to a California address, at the rate for the customer's location (use the [CDTFA tax rate lookup](https://cdtfa.ca.gov/taxes-and-fees/rates.aspx)). A contract that gave the customer access in 2026 for its full term may not need tax until it renews. Check with our tax advisor before you skip it.

### When we buy a new tool
For any new SaaS tool over about $1,500 a year, send the blanket MPU certificate when we sign up, and add the vendor to the MPU Review and Vendor Spend tabs. For smaller tools, accept any California tax the vendor charges. If it charges none, include its spend in the "Other vendors" row so we self-assess the tax.

### Every quarter
The return is due the last day of the month after the quarter ends (April 30, July 31, October 31, January 31).

1. **Enter vendor spend.** In the Vendor Spend tab, enter what each MPU vendor billed us in the quarter, using Zeni or the vendor invoices. Also enter:
   - Any "Advisor check" vendor our advisor has ruled taxable.
   - Any other vendor that did not charge California tax.
2. **Enter headcount.** From Deel, take total headcount and the number of people based in California at the end of the quarter. Enter both in the Quarterly Filing tab. The tracker works out the California share.
3. **Check the tax rate.** Confirm the California tax rate at the top of the Quarterly Filing tab still matches where our California people are (7.25% to 11.75% depending on city and county).
4. **Enter sales tax collected.** Add up the California sales tax we charged customers in the quarter (from Stripe and HubSpot invoices) and enter it in the Quarterly Filing tab.
5. **Check vendor invoices.** If a vendor with an MPU certificate on file still charged California tax, ask them for a credit and remind them the certificate is on file.
6. **File and pay.** Log into [CDTFA online services](https://cdtfa.ca.gov/services/) (login in 1Password) and file the sales and use tax return for the period:
   - Report our sales to California customers and the tax collected.
   - Report the use tax amount from the tracker as purchases subject to use tax.
   - Review everything, pay, and submit.
7. **Save and check off.** Download the confirmation, save it in the [tax filings folder](https://drive.google.com/drive/folders/1xtrbFJaAmwgF9VdWnvzztevXi1MUJDMR) under the quarter, then tick Filed and Paid in the tracker and add the confirmation number.

### Rules to know
- **How we split the cost:** we use the share of our headcount based in California. Splitting by number of users is presumed reasonable under CDTFA Regulation 1600.2. Splitting by where a vendor's servers are is not allowed.
- **Records:** keep the signed MPU certificates, vendor confirmations, headcount figures and each quarter's calculation. California can audit back 3 years, or 8 years if a return was never filed.
- **Late filing:** late returns or payments carry a 10% penalty plus interest.

## Internal Documentation & Storage
All finalized tax filings, monthly financial packages, and signed vendor contracts are stored in [this folder in Google Drive](https://drive.google.com/drive/folders/1xtrbFJaAmwgF9VdWnvzztevXi1MUJDMR). Access is limited to the Accounting Team and Executive Leadership.

## Quarterly Investor Reporting
FlowFuse shares a quarterly reporting update with investors after each quarter closes.
- Update the [reporting spreadsheet](https://docs.google.com/spreadsheets/d/10K12_RdNOu81-Ooxh1Vca6dF_EN3VWl2/edit?gid=1113941930#gid=1113941930) shared with investors using the figures from the [ops plan](https://docs.google.com/spreadsheets/d/1bj9_zIerk9wut9Mivzz2Z00kbMa4wp0omVuCb2accDs/edit?gid=829312596#gid=829312596). 
- Complete the update within 30 days after the end of each quarter (e.g., Q1 reporting is due by April 30).
