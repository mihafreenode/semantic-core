# The empty warehouse

*Formal Methods for the Rest of Us* · Local research notes · AI-generated, human-directed · Unpublished

## Proposed opening

> We had a program that calculated the cheapest solution. We had another program that independently enumerated the possibilities and confirmed the answer. Both agreed. Both were wrong.
>
> It took one customer ordering absolutely nothing to demonstrate why.

The second program tried the possible ways of shipping whole units. For an order of zero, that was a short list. It could ship nothing from an open warehouse. It could ship exactly as much from a closed one.

**Who was responsible for delivery?**

## A case to work through

Imagine one planning period and one warehouse. Opening costs 7. Shipping is free. Orders must be filled, and only an open warehouse can ship goods. Every listed customer must have a full allocation of responsibility across open warehouses, even on a day when there is nothing to send.

| Customer list | Cheapest plan if we check only quantities | Cheapest plan under the assignment rule |
| --- | --- | --- |
| Nobody listed | Closed, 0 | Closed, 0 |
| One customer ordering nothing | Closed, 0 | Open, 7 |
| One customer ordering one unit | Open, 7 | Open, 7 |

The middle row is the story. Remove the customer and the obligation disappears. Increase the order and shipping a single unit forces the warehouse to open anyway. A busy day can hide the mistake.

Let the order be *q* and the warehouse's share be *s*. The shipment is *q × s*. At positive demand we can divide by *q* to recover the share. At zero demand, a full share and no share both produce zero. The shipment has lost the very distinction the contract asks us to check.

For a listed customer the shares must sum to one. Closed warehouses can take no share. With all warehouses closed the sum is zero, so the plan is impossible. Conversely, if every customer can use every warehouse and there are no other constraints, one open warehouse can take everyone's full share. This is a feasibility argument. It does not say one warehouse will always be cheapest or have enough capacity.

## Evidence and wording

The opening describes a documented synthetic discovery case. The larger regression example also exercised the all-zero boundary. The prices and table above are new. Both programs considered the empty opening plan feasible under the assignment rule. Each needed a separate feasibility check before costing shipments. A quantity-only contract can legitimately allow every site to stay closed.

Keep “independently” about the calculation. The checker used a different algorithm, yet both relied on the same reduction to quantities. For the article, I recommend replacing the second sentence with “A second program checked the price by enumerating whole-unit shipments.” The enumeration confirmed a price under that reduction. It could never establish that the reduction preserved every obligation.

The formal investigation prompted the example. The recorded machine-checked proof concerns the mathematical assignment rules for finite lists, binary openings, unrestricted access and at least one customer and scenario. Testing the programs against that result exposed the discrepancy. The proof does not certify either executable. The table was checked locally by trying both opening decisions. The original proof and software runs were reviewed by inspection.

## A design question to keep

When converting one representation into another, **which states does the contract distinguish even though the conversion makes them identical?** Write a pair down before both implementations adopt the conversion. If the distinction matters, check it while the original information is still available.

Next, [what if the verification pipeline itself loses a requirement?](verification-pipeline.md)
