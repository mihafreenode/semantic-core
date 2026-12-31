# Formal methods for the rest of us: what I’d ask my coding agent much earlier

One of the more useful things I’ve asked a coding agent to do lately is to deliberately introduce a bug.

I was curious how much I could learn about an unfamiliar codebase over a cup of coffee. Pick a business rule, break it in a fairly plausible way and see who complains.

Sometimes a test fails in a part of the application I hadn’t thought was related. Sometimes nothing happens. Either way, I now have a much better idea of what to read next.

After experimenting with agents on logistics, audit trails and event processing, I’ve been moving a few of these questions earlier and earlier. One of them is worth asking before you even agree on the fields in an API.

## What would we do with a yes?

Here’s a little example I put together with a coding agent.

A dispatcher has two identical trucks, each with room for ten pallets. Each truck can make one trip. We have three orders, and each order has to travel together on one truck.

Can we take the orders?

Before asking an agent to implement that decision, I’d now ask it this.

> Give me two reasonable interpretations of the requirement. Find the smallest example where they give different answers. What would I need to ask the dispatcher to settle it?

In this case I’d want to know what happens when the dispatcher clicks Yes. Do we put the orders on a shortlist for a route planner to consider? Or do we pick up the phone and promise the customer a truck?

Keep that distinction in mind. Here’s our deliberately flawed first attempt.

    return max(a, b, c) <= capacity and a + b + c <= 2 * capacity

Every order fits on a truck. There’s enough room in the fleet. All five tests pass.

## Which mistakes would our tests notice?

> In a disposable copy, introduce ten plausible bugs, one at a time. For each, show me an input where the original worked and the change broke it. Run the existing tests unchanged. Which bugs survived?

This is mutation testing. We changed a comparison, left an order out of a calculation, changed the available capacity and so on.

The tests caught eight of the ten changes. Both survivors allowed an oversized order through. One ignored the size of the second order, the other the third.

Guess where we’d put the oversized order in our test. :)

We moved it into the other two positions, added those examples and ran the same ten changes again. Ten out of ten.

The follow-up I’d ask much earlier is this.

> What can I change about the input that should leave the answer alone? Turn that into a test.

Here, shuffling the orders shouldn’t matter. That one observation gives us a test we can apply to every example we ever generate. It’s called metamorphic testing, and it’s particularly handy when working out the right answer is expensive.

We tried all six permutations on each of the 10,000 inputs below. Our original function passed every time.

As it happens, you can be consistently wrong in all six permutations.

## What’s the slowest, most obvious way to get the right answer?

I’ve become rather fond of asking agents to write code that would be hopelessly inefficient in production.

> Give a fresh agent just the written rules. Have it solve tiny cases by trying every possibility. Compare the answers with our implementation and shrink any disagreement until I can check it by hand.

That’s differential testing. For this demonstration the same assistant wrote both versions. On a real investigation I’d keep the second agent away from the first implementation. It’s remarkably easy to explain your favourite assumption to both of them.

With three orders there are only eight ways to assign them to two trucks. We tried all eight for every combination of three order sizes and a truck capacity, each ranging from one to ten pallets.

Out of 10,000 inputs, our original function accepted **200 impossible loads**. That tells us something about this set of examples. I have no idea how often they turn up at a warehouse.

With capacity fixed at ten, the smallest disagreement by total load was **5, 6 and 6 pallets**.

Seventeen pallets. Twenty spaces. Three spaces to spare.

Try loading the trucks.

## Could you show me how to load them?

This is probably the cheapest trick in the article. I wish I’d used it more often.

> Whenever the function says yes, have it return one example that works. Write a much simpler piece of code to check the example.

For each order, give me the number of the truck it goes on. My checker starts with ten free spaces on each truck and subtracts each order from the appropriate truck. Even when two orders are identical, it needs an answer for each of them.

We went back over the 10,000 inputs. For those same 200 enthusiastic yeses, even a search through every possible loading came back empty-handed.

The useful bit is what happens when the software gets considerably more complicated. I might have very little hope of finding the best schedule for a factory. Give me a proposed schedule, though, and I can check whether you’ve booked the same machine for two jobs at three o’clock on Tuesday.

I’d now ask for that checker while we’re still discussing what a valid schedule looks like. We can worry about finding good schedules afterwards.

## What did we actually prove?

At least two orders have to share a truck. Even the two smallest add up to eleven.

That observation gives us a simple solution. Check that the largest order fits on its own and the two smallest fit together.

> Use Z3 to look for a case where this rule disagrees with trying all eight assignments. Show me the assumptions. If you find a counterexample, run it through the actual code. Check the original rule in both directions too.

Z3 is a solver. We asked whether any positive integers could make the corrected rule and the eight possible assignments disagree. It answered `unsat`. No such inputs exist in the mathematical model, even when we remove the upper limit of ten.

The most useful result concerned the original, supposedly broken function. **Every load it rejected really was impossible.**

I’d happily use it to discard impossible loads before an expensive search. I’d be rather less happy if somebody wired its return value directly to the booking confirmation.

## Can we break the proof?

There’s a slightly mischievous follow-up I like.

> Take out a check we believe is essential. Run the proof again. If it still passes, find out why.

We removed the check that the largest order fits on a truck. Then we asked Z3 to verify the weakened rule under a fairly innocent-looking assumption. Our inputs would consist of orders that individually fit on a truck.

The proof passed. We’d moved the very check we’d just deleted into the assumptions of the proof. :)

Drop that assumption and try orders of 1, 1 and 4 pallets with a truck capacity of 3. The two smallest fit together beautifully. Good luck with the other one.

Now I want to know who guarantees that assumption. The order entry screen? The import from the ERP? What happens if somebody changes the vehicle after the orders have been entered?

That last question is the sort of thing I want to ask while we’re drawing boxes on a whiteboard.

## Could the code possibly know the answer?

Sometimes I’d go back even further, to the data we decided to keep.

> Find two situations that look identical in the data available to this decision, but where the business expects different answers.

Suppose we want to handle more orders and somebody suggests sending the planner a summary. For each shipment we’ll send the number of orders, the total pallets and the largest order.

Here are two shipments for our ten-pallet trucks.

- **4, 4, 4, 8.** The eight has to travel alone. That leaves twelve pallets for the other truck.
- **2, 8, 5, 5.** Put the two with the eight and the fives together.

We checked all possible assignments for the first shipment and verified a loading for the second. Both summaries say exactly the same thing. Four orders, twenty pallets, largest order eight.

You can spend as much money as you like on a better solver. Somewhere upstream we threw away the information it needed.

I’d quite like to have that conversation before we agree on the API.

## Where would I start on Monday morning?

On an existing project, I’d pick one decision people rely on and ask my agent to follow it in both directions.

> Find where we use this answer and what we assume it means. Then trace each input back to where it came from. Which assumptions are actually checked, and which ones did we just make in our tests?

That last bit cost us some time on another routing problem. Our solver agreed with brute force on random examples. The generator used straight-line distances, so it never produced a travel-time table where going via another stop was quicker than going directly. The software accepted such tables quite happily. Feed it one and it could declare a perfectly feasible delivery impossible.

I now ask to see the test generator much earlier. Sometimes it’s the best specification you have of the world the developers imagined.

AI has made levels of software assurance economically feasible for me that I wouldn’t have considered before. The part I enjoy most is how quickly a casual question about somebody’s code can turn into a very specific question for a dispatcher.

And if I’d asked the dispatcher first, I might even have given the function a better name.

`passesCapacityScreen` and `canPromiseDelivery` are two very different things.
