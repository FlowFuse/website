---
title: "Channel Partners"
navigation:
  order: 2
---

# Channel Partners

Channel partners — **resellers, referrers, and system integrators** — extend
FlowFuse's reach **commercially**. There's no device to certify, so this is a lighter
motion than the [hardware partnership](/handbook/sales/partnerships/hardware-partners/):
it's governed by agreements and fees rather than a staged technical process. Here are
[our standard terms](https://docs.google.com/document/d/1BVls7LEC1CBQ6wlrb8GeWSYr2vj9fMqgdsWiWLoQZOY/edit){rel="nofollow"}.

## Reseller partnerships

Partners under the [Reseller Agreement](https://docs.google.com/document/d/1uaRahdTSWYxMvejAXlg0FT-WYXXpcEEKKMPGDtrhf4g){rel="nofollow"} work with us in two ways, for **Enterprise subscriptions only**:

- **Partner-Sourced Direct Sale:** the partner sources and registers the opportunity, FlowFuse approves it, sells to the customer and invoices them directly. The partner earns a commission.
- **Partner Resale:** the partner buys the subscription from FlowFuse, invoices the end customer and remains their primary point of contact. FlowFuse may assist with the sale and provide ongoing support. The partner gets a discount on our invoice.

After signing, partners get access to the [Deal Registration Form](https://docs.google.com/document/d/16_ebDfXdC9tenUOhOA5-sTDnJBN2aqTZ4vmqmfJ7v9I){rel="nofollow"} to register opportunities.

### Partner compensation

Compensation is calculated on the **net price**: list price less any discounts or credits given to the end customer. This rewards partners for holding the customer's price. FlowFuse confirms the deal type when it approves the deal registration.

| Deal type | How it works | Partner compensation | Invoicing |
| --- | --- | --- | --- |
| Partner-Sourced Direct Sale | The partner sources and registers the opportunity, and FlowFuse approves it. FlowFuse bills the end customer directly and works directly with the customer on adoption and expansion. | 20% commission on the net price | FlowFuse invoices the customer. The partner is paid quarterly, after the customer has paid. |
| Partner Resale | The partner buys the subscription from FlowFuse, bills the end customer and remains their primary point of contact. FlowFuse may assist with the sale and provide ongoing support. | 15% discount off the net price | FlowFuse invoices the partner, with the discount on the invoice. |

- Compensation applies for the first 24 months from the end customer's first order with FlowFuse on any plan, whether bought directly or through a partner. This includes upsells and renewals in that period. After month 24 there is no commission or discount unless agreed otherwise in writing.
- No compensation applies to unregistered or unapproved deals, self-service purchases, or internal-use licenses.
- Each deal earns one type of compensation: a commission on a Direct Sale or a discount on a Resale, never both.

### Setting up partner deals in HubSpot

For both deal types:

1. Associate the end customer with the **End-user** label and set it as the **Primary** company, so reporting and ARR roll up to the customer. To be able to do so, hover over the company name on the right hand side of the hubspot deal, click the 3 dots and click "edit association label".
2. Set **Partner deal type** (Partner-Sourced Direct Sale or Partner Resale) and **Partner compensation end date** (24 months after the end customer's first FlowFuse order on any plan). Any agreed exception goes in the deal notes and the Order Form.
3. Keep the deal amount at the net price: list price less any customer discount. This is the ARR figure.

### Invoicing a Partner-Sourced Direct Sale

1. Associate the partner with the **Referral** label, and the customer's billing contact with the **Billing contact** label.
2. Set Opportunity Source to **Partner**.
3. Invoice the end customer as normal, with any customer discount on the product line. No partner discount goes on the invoice.
4. The partner's 20% commission is paid quarterly. See [Partner commissions](#partner-commissions).

### Invoicing a Partner Resale

1. Associate the partner with the **Reseller** label, and the partner's billing contact with the **Billing contact** label.
2. Build the invoice to the partner:
    - Recipient: the partner's billing contact and company, not the end customer. HubSpot may prefill the Primary company, so check this every time.
    - Product lines at list price, with any customer discount entered as a discount on the product line. This makes the invoice subtotal the net price.
    - Check the deal's **Partner compensation end date**. If the invoice date is after it, no partner discount applies.
    - The partner discount in the invoice-level discount field: choose **percentage**, enter 15, and label it `Partner discount: Partner Resale 15%`. HubSpot then applies it to the net price.
    - First lines of Comments, above the bank details: `End customer: <Customer>` and `Subscription term: <start> to <end>`.
    - PO number, if the partner sends one.
3. Invoices are in USD unless another currency is agreed in the Order Form.

**Example:** a Partner Resale for 3 FlowFuse Edge instances at EUR 25,500 list, with a EUR 6,500 customer credit:

| Line | Amount |
| --- | --- |
| FlowFuse Edge - Small - Self-hosted (3 x EUR 8,500) | EUR 25,500 |
| Customer discount: year-1 transition credit | (EUR 6,500) |
| Net price | EUR 19,000 |
| Partner discount: Partner Resale 15% of net price | (EUR 2,850) |
| **Total due from partner** | **EUR 16,150** |

If the same deal were a Partner-Sourced Direct Sale, FlowFuse would invoice the customer EUR 19,000 and pay the partner a EUR 3,800 commission (20%) after the customer pays.

### Partner commissions

Commissions are paid quarterly on Partner-Sourced Direct Sales, and only on amounts FlowFuse has received from the customer. In the first week after each quarter:

1. Pull closed-won deals with Partner deal type **Partner-Sourced Direct Sale** whose customer invoices were paid during the quarter, and whose invoice date is before the deal's Partner compensation end date.
2. Calculate 20% of the net price paid on each deal.
3. Send the partner a statement and ask them to confirm it in writing.
4. Once confirmed, the partner invoices FlowFuse. Send the invoice to billing, which pays it within 30 days.

## System integrators

FlowFuse also continues to build its partner channel by working with strategic System Integrators.

When there's interest in becoming a partner FlowFuse requires a project to collaborate on jointly. Implementation projects structure the partnership and learning on both sides.

When a System Integrator resells FlowFuse to its client, it is a Partner Resale under the [Reseller partnerships](#reseller-partnerships) terms.

Please [contact us](/partners/) to discuss and complete an agreement.

## Referral partner fees

Referral partner fees are paid quarterly for closed won deals attributed to a referral partner, in line with the applicable partnership agreement. Referral partners work with FlowFuse to help identify and close deals, and are compensated for successful referrals.

In the first week after the quarter has passed, calculate the commission payments:

1. Pull closed won deals from HubSpot
2. Calculate the fees and apply the rates in the partnership agreement (stored on Google Drive) to the applicable deal value
3. Confirm the numbers in writing and request for an invoice
4. Send invoice to billing to process the total fees due

