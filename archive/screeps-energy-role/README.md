# Test a Screeps upgrader's energy decisions with Node.js

*Writing sample by Merveille Mbani, with Codex assistance disclosed.*

Two creeps can each carry 20 energy and need different instructions. One is still harvesting on its way to a full store. The other has started spending energy at the controller. Both carry the same amount, so the decision also needs the creep's previous mode.

Start by testing that decision separately from movement and controller actions. For an energy-only creep with working carry capacity, use three inputs from the current snapshot. Take the previous mode from memory, the stored energy from `store.getUsedCapacity(RESOURCE_ENERGY)`, and the space remaining from `store.getFreeCapacity(RESOURCE_ENERGY)`. The helper takes those values directly, so the tests can run in Node without a Screeps server. [Screeps World API](https://docs.screeps.com/api/#Store) · [Game tick and command timing](https://docs.screeps.com/scripting-basics.html)

## The partial store is the revealing case

An early version picked `harvest` when the store was empty and `upgrade` whenever it had any energy. The empty and full tests passed. The partially full test failed because a creep with 20 energy switched out of harvesting early. The cycle test caught that same transition in a sequence.

The corrected rule switches to `harvest` at empty, switches to `upgrade` at full, and keeps the current mode between those points. Here are the decisions for a 50-energy store, sampled over a fill-and-spend cycle.

| Stored energy | Previous mode | Next mode |
| --- | --- | --- |
| 0 | Upgrade | Harvest |
| 20 | Harvest | Harvest |
| 50 | Harvest | Upgrade |
| 20 | Upgrade | Upgrade |
| 0 | Upgrade | Harvest |

Run the fixture with the built-in test runner. It needs Node.js and the two source files in the same directory.

```powershell
node --test energy-mode.test.cjs
```

The baseline passed two tests and failed two. The corrected helper passed all four in Node.js 24.15.0 on November 10, 2026. This fixture covers the mode decision for supplied store values. Movement, action return codes, and the live game tick require their own checks.

[Decision helper](energy-mode.cjs) · [Runnable tests](energy-mode.test.cjs)
