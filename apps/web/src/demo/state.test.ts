import { describe, expect, it } from "vitest";
import {
  consumptionVariance,
  createInitialState,
  expectedConsumption,
  inventoryValueMinor,
  kpis,
  lowStockItems,
  reducer,
  type DemoAction,
  type DemoState,
} from "./state";

const at = "2026-12-04T10:00:00.000Z";

function run(actions: DemoAction[], state: DemoState = createInitialState()): DemoState {
  return actions.reduce(reducer, state);
}

function onHand(state: DemoState, itemId: string): number {
  return state.items.find((i) => i.id === itemId)!.onHand;
}

describe("demo stock", () => {
  it("receives and issues stock and records each movement", () => {
    const state = run([
      { type: "stock/receive", itemId: "soap", quantity: 10, at },
      { type: "stock/issue", itemId: "soap", quantity: 3, at },
    ]);

    expect(onHand(state, "soap")).toBe(67);
    expect(state.movements.map((m) => [m.type, m.quantity])).toEqual([
      ["issue", 3],
      ["receipt", 10],
    ]);
  });

  it("refuses an issue that would make stock negative", () => {
    const before = createInitialState();
    const after = reducer(before, { type: "stock/issue", itemId: "ac-filter", quantity: 10, at });

    expect(after).toBe(before);
  });

  it("values inventory in integer minor units", () => {
    const state = createInitialState();
    const expected = state.items.reduce((sum, i) => sum + i.onHand * i.unitCostMinor, 0);

    expect(Number.isInteger(inventoryValueMinor(state))).toBe(true);
    expect(inventoryValueMinor(state)).toBe(expected);
  });
});

describe("demo procurement", () => {
  it("suggests a request for low stock, skipping items already on an open request", () => {
    const state = run([{ type: "request/suggest" }]);
    const suggested = state.requests[0]!;

    // soap and water are low; bulb is low too but already on PR-0001.
    expect(suggested.lines.map((l) => l.itemId)).toEqual(["soap", "water"]);
    expect(suggested.lines.map((l) => l.quantity)).toEqual([340, 432]);
    expect(suggested.status).toBe("pending");
  });

  it("does not create a second request for the same shortage", () => {
    const once = run([{ type: "request/suggest" }]);

    expect(reducer(once, { type: "request/suggest" })).toBe(once);
  });

  it("runs approve, order, receive and puts the goods into stock", () => {
    const suggested = run([{ type: "request/suggest" }]);
    const id = suggested.requests[0]!.id;
    const state = run(
      [
        { type: "request/approve", id },
        { type: "request/order", id },
        { type: "request/receive", id, at },
      ],
      suggested,
    );

    expect(state.requests[0]!.status).toBe("received");
    expect(onHand(state, "soap")).toBe(400);
    expect(onHand(state, "water")).toBe(480);
    expect(lowStockItems(state).map((i) => i.id)).toEqual(["bulb"]);
  });

  it("cannot order a request that was not approved", () => {
    const state = run([{ type: "request/order", id: 1 }]);

    expect(state.requests.find((r) => r.id === 1)!.status).toBe("pending");
  });
});

describe("demo housekeeping", () => {
  it("gives the PRD example quantities for a standard double with two occupants", () => {
    const room = createInitialState().rooms.find((r) => r.number === "101")!;

    expect(expectedConsumption(room)).toEqual({
      shampoo: 2,
      "shower-gel": 2,
      soap: 2,
      "toilet-paper": 2,
      water: 2,
      slippers: 2,
    });
  });

  it("completing a room consumes stock and records expected against actual", () => {
    const state = run([{ type: "room/complete", room: "101", actual: { water: 4 }, at }]);

    expect(state.rooms.find((r) => r.number === "101")!.status).toBe("clean");
    expect(onHand(state, "water")).toBe(44);
    expect(onHand(state, "shampoo")).toBe(178);
    expect(consumptionVariance(state).find((v) => v.itemId === "water")).toEqual({
      itemId: "water",
      expected: 2,
      actual: 4,
    });
  });

  it("a room is inspected only after it is clean", () => {
    const dirty = run([{ type: "room/inspect", room: "101" }]);
    expect(dirty.rooms.find((r) => r.number === "101")!.status).toBe("dirty");

    const clean = run([{ type: "room/inspect", room: "202" }]);
    expect(clean.rooms.find((r) => r.number === "202")!.status).toBe("inspected");
  });
});

describe("demo maintenance", () => {
  it("reports a fault as a new work order and walks it to verified", () => {
    let state = run([
      { type: "workorder/report", title: " Broken lamp ", location: "203", priority: "normal" },
    ]);
    const order = state.workOrders[0]!;
    expect(order).toMatchObject({ status: "new", location: "203", number: "WO-0006" });
    expect(order.title.hr).toBe("Broken lamp");

    for (let i = 0; i < 6; i++) state = reducer(state, { type: "workorder/advance", id: order.id });
    expect(state.workOrders[0]!.status).toBe("verified");
  });

  it("ignores a fault report without a title", () => {
    const before = createInitialState();

    expect(
      reducer(before, { type: "workorder/report", title: "  ", location: "101", priority: "low" }),
    ).toBe(before);
  });
});

describe("demo KPIs", () => {
  it("derives the tiles from the same state the screens show", () => {
    const k = kpis(createInitialState());

    expect(k).toMatchObject({
      roomsTotal: 12,
      roomsOccupied: 10,
      occupancyPercent: 83,
      lowStock: 3,
      pendingApprovals: 1,
      openOrders: 1,
      roomsToClean: 7,
      openWorkOrders: 3,
    });
    expect(k.revParMinor).toBe(Math.round((12850 * 10) / 12));
  });

  it("reset returns to the starting data", () => {
    const changed = run([{ type: "stock/receive", itemId: "soap", quantity: 5, at }]);

    expect(reducer(changed, { type: "reset" })).toEqual(createInitialState());
  });
});
