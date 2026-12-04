// Clickable demo: in-memory state only. Nothing here touches a database, and
// nothing here is the domain model (that is being built for the shared AIDEA
// platform). It exists so the flows can be clicked through on localhost.

export interface Localized {
  hr: string;
  en: string;
}

export type Unit = "pcs" | "roll" | "bottle" | "pair";

export interface Item {
  id: string;
  name: Localized;
  unit: Unit;
  onHand: number;
  min: number;
  max: number;
  /** Integer minor units (cents). */
  unitCostMinor: number;
}

export type MovementType = "receipt" | "issue" | "consumption";

export interface Movement {
  id: number;
  itemId: string;
  type: MovementType;
  quantity: number;
  /** ISO timestamp. */
  at: string;
  reference: string;
}

export type RequestStatus = "pending" | "approved" | "rejected" | "ordered" | "received";

export interface RequestLine {
  itemId: string;
  quantity: number;
  unitCostMinor: number;
}

export interface PurchaseRequest {
  id: number;
  number: string;
  lines: RequestLine[];
  status: RequestStatus;
}

export type RoomType = "standard" | "deluxe" | "suite";
export type RoomStatus = "dirty" | "in_progress" | "clean" | "inspected";
export type CleaningType = "checkout" | "stayover";

export interface Room {
  number: string;
  floor: number;
  type: RoomType;
  occupants: number;
  cleaning: CleaningType;
  status: RoomStatus;
}

export interface ConsumptionRecord {
  room: string;
  itemId: string;
  expected: number;
  actual: number;
}

export type WorkOrderStatus = "new" | "assigned" | "in_progress" | "done" | "verified";
export type Priority = "low" | "normal" | "high";

export interface WorkOrder {
  id: number;
  number: string;
  title: Localized;
  location: string;
  priority: Priority;
  status: WorkOrderStatus;
}

export interface DemoState {
  items: Item[];
  movements: Movement[];
  requests: PurchaseRequest[];
  rooms: Room[];
  consumption: ConsumptionRecord[];
  workOrders: WorkOrder[];
  /** Average daily rate in minor units, as a PMS would report it. */
  adrMinor: number;
  nextId: number;
}

export type DemoAction =
  | { type: "reset" }
  | { type: "stock/receive"; itemId: string; quantity: number; at: string }
  | { type: "stock/issue"; itemId: string; quantity: number; at: string }
  | { type: "request/suggest" }
  | { type: "request/approve"; id: number }
  | { type: "request/reject"; id: number }
  | { type: "request/order"; id: number }
  | { type: "request/receive"; id: number; at: string }
  | { type: "room/start"; room: string }
  | { type: "room/complete"; room: string; actual: Record<string, number>; at: string }
  | { type: "room/inspect"; room: string }
  | { type: "workorder/advance"; id: number }
  | { type: "workorder/report"; title: string; location: string; priority: Priority };

const WORK_ORDER_FLOW: readonly WorkOrderStatus[] = [
  "new",
  "assigned",
  "in_progress",
  "done",
  "verified",
];

export function nextWorkOrderStatus(status: WorkOrderStatus): WorkOrderStatus | undefined {
  return WORK_ORDER_FLOW[WORK_ORDER_FLOW.indexOf(status) + 1];
}

/**
 * The room standard: what one clean should use. For a standard double room
 * with two occupants on checkout this gives the PRD §6.2 example quantities.
 */
export function expectedConsumption(room: Room): Record<string, number> {
  const perOccupant = Math.max(room.occupants, 1);
  return {
    shampoo: perOccupant,
    "shower-gel": perOccupant,
    soap: perOccupant,
    "toilet-paper": 2,
    water: perOccupant,
    slippers: room.cleaning === "checkout" ? perOccupant : 0,
  };
}

export function createInitialState(): DemoState {
  const item = (
    id: string,
    hr: string,
    en: string,
    unit: Unit,
    onHand: number,
    min: number,
    max: number,
    unitCostMinor: number,
  ): Item => ({ id, name: { hr, en }, unit, onHand, min, max, unitCostMinor });

  const room = (
    number: string,
    type: RoomType,
    occupants: number,
    cleaning: CleaningType,
    status: RoomStatus,
  ): Room => ({ number, floor: Number(number[0]), type, occupants, cleaning, status });

  return {
    items: [
      item("shampoo", "Šampon 30 ml", "Shampoo 30 ml", "pcs", 180, 100, 400, 32),
      item("shower-gel", "Gel za tuširanje 30 ml", "Shower gel 30 ml", "pcs", 160, 100, 400, 30),
      item("soap", "Sapun 20 g", "Soap 20 g", "pcs", 60, 100, 400, 18),
      item("toilet-paper", "Toaletni papir", "Toilet paper", "roll", 240, 150, 600, 41),
      item("water", "Voda 0,5 l", "Water 0.5 l", "bottle", 48, 120, 480, 29),
      item("slippers", "Papuče", "Slippers", "pair", 130, 80, 300, 95),
      item(
        "cleaner",
        "Univerzalno sredstvo 1 l",
        "All-purpose cleaner 1 l",
        "bottle",
        22,
        10,
        40,
        345,
      ),
      item("bulb", "LED žarulja E27", "LED bulb E27", "pcs", 14, 20, 80, 219),
      item("ac-filter", "Filter za klimu", "AC filter", "pcs", 9, 6, 24, 1250),
      item("coffee", "Kapsule kave", "Coffee capsules", "pcs", 320, 200, 800, 27),
    ],
    movements: [],
    requests: [
      {
        id: 1,
        number: "PR-0001",
        status: "pending",
        lines: [{ itemId: "bulb", quantity: 60, unitCostMinor: 219 }],
      },
      {
        id: 2,
        number: "PR-0002",
        status: "ordered",
        lines: [{ itemId: "coffee", quantity: 400, unitCostMinor: 27 }],
      },
    ],
    rooms: [
      room("101", "standard", 2, "checkout", "dirty"),
      room("102", "standard", 2, "stayover", "dirty"),
      room("103", "deluxe", 1, "stayover", "in_progress"),
      room("104", "standard", 0, "checkout", "inspected"),
      room("201", "standard", 2, "checkout", "dirty"),
      room("202", "deluxe", 3, "stayover", "clean"),
      room("203", "standard", 2, "stayover", "dirty"),
      room("204", "suite", 2, "checkout", "dirty"),
      room("301", "suite", 4, "stayover", "clean"),
      room("302", "deluxe", 2, "checkout", "dirty"),
      room("303", "standard", 0, "checkout", "inspected"),
      room("304", "standard", 1, "stayover", "inspected"),
    ],
    consumption: [],
    workOrders: [
      {
        id: 3,
        number: "WO-0003",
        title: { hr: "Klima ne hladi", en: "Air conditioning not cooling" },
        location: "204",
        priority: "high",
        status: "new",
      },
      {
        id: 4,
        number: "WO-0004",
        title: { hr: "Slavina kaplje", en: "Dripping tap" },
        location: "102",
        priority: "normal",
        status: "assigned",
      },
      {
        id: 5,
        number: "WO-0005",
        title: { hr: "Pregorjela žarulja u hodniku", en: "Corridor light bulb out" },
        location: "301",
        priority: "low",
        status: "in_progress",
      },
    ],
    adrMinor: 12850,
    nextId: 6,
  };
}

function changeStock(
  state: DemoState,
  itemId: string,
  delta: number,
  type: MovementType,
  at: string,
  reference: string,
): DemoState {
  if (delta === 0 || !state.items.some((i) => i.id === itemId)) return state;
  return {
    ...state,
    items: state.items.map((i) => (i.id === itemId ? { ...i, onHand: i.onHand + delta } : i)),
    movements: [
      { id: state.nextId, itemId, type, quantity: Math.abs(delta), at, reference },
      ...state.movements,
    ],
    nextId: state.nextId + 1,
  };
}

function setRequestStatus(
  state: DemoState,
  id: number,
  from: RequestStatus,
  to: RequestStatus,
): DemoState {
  return {
    ...state,
    requests: state.requests.map((r) =>
      r.id === id && r.status === from ? { ...r, status: to } : r,
    ),
  };
}

function setRoomStatus(state: DemoState, number: string, from: RoomStatus, to: RoomStatus) {
  return {
    ...state,
    rooms: state.rooms.map((r) =>
      r.number === number && r.status === from ? { ...r, status: to } : r,
    ),
  };
}

const OPEN_REQUEST: readonly RequestStatus[] = ["pending", "approved", "ordered"];

export function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "reset":
      return createInitialState();

    case "stock/receive":
      if (action.quantity <= 0) return state;
      return changeStock(state, action.itemId, action.quantity, "receipt", action.at, "");

    case "stock/issue": {
      const item = state.items.find((i) => i.id === action.itemId);
      // Negative stock is refused.
      if (!item || action.quantity <= 0 || item.onHand < action.quantity) return state;
      return changeStock(state, action.itemId, -action.quantity, "issue", action.at, "");
    }

    case "request/suggest": {
      const alreadyRequested = new Set(
        state.requests
          .filter((r) => OPEN_REQUEST.includes(r.status))
          .flatMap((r) => r.lines.map((l) => l.itemId)),
      );
      const lines = lowStockItems(state)
        .filter((i) => !alreadyRequested.has(i.id))
        .map((i) => ({ itemId: i.id, quantity: i.max - i.onHand, unitCostMinor: i.unitCostMinor }));
      if (lines.length === 0) return state;
      const number = `PR-${String(state.nextId).padStart(4, "0")}`;
      return {
        ...state,
        requests: [{ id: state.nextId, number, status: "pending", lines }, ...state.requests],
        nextId: state.nextId + 1,
      };
    }

    case "request/approve":
      return setRequestStatus(state, action.id, "pending", "approved");
    case "request/reject":
      return setRequestStatus(state, action.id, "pending", "rejected");
    case "request/order":
      return setRequestStatus(state, action.id, "approved", "ordered");

    case "request/receive": {
      const request = state.requests.find((r) => r.id === action.id && r.status === "ordered");
      if (!request) return state;
      const received = request.lines.reduce(
        (s, line) =>
          changeStock(s, line.itemId, line.quantity, "receipt", action.at, request.number),
        state,
      );
      return setRequestStatus(received, action.id, "ordered", "received");
    }

    case "room/start":
      return setRoomStatus(state, action.room, "dirty", "in_progress");

    case "room/complete": {
      const room = state.rooms.find((r) => r.number === action.room);
      if (!room || (room.status !== "dirty" && room.status !== "in_progress")) return state;

      let next = state;
      const records: ConsumptionRecord[] = [];
      for (const [itemId, expected] of Object.entries(expectedConsumption(room))) {
        const actual = Math.max(action.actual[itemId] ?? expected, 0);
        const onHand = next.items.find((i) => i.id === itemId)?.onHand ?? 0;
        next = changeStock(
          next,
          itemId,
          -Math.min(actual, onHand),
          "consumption",
          action.at,
          room.number,
        );
        records.push({ room: room.number, itemId, expected, actual });
      }
      return {
        ...next,
        consumption: [...records, ...next.consumption],
        rooms: next.rooms.map((r) => (r.number === room.number ? { ...r, status: "clean" } : r)),
      };
    }

    case "room/inspect":
      return setRoomStatus(state, action.room, "clean", "inspected");

    case "workorder/advance":
      return {
        ...state,
        workOrders: state.workOrders.map((w) =>
          w.id === action.id ? { ...w, status: nextWorkOrderStatus(w.status) ?? w.status } : w,
        ),
      };

    case "workorder/report": {
      const title = action.title.trim();
      if (title === "") return state;
      return {
        ...state,
        workOrders: [
          {
            id: state.nextId,
            number: `WO-${String(state.nextId).padStart(4, "0")}`,
            title: { hr: title, en: title },
            location: action.location,
            priority: action.priority,
            status: "new",
          },
          ...state.workOrders,
        ],
        nextId: state.nextId + 1,
      };
    }
  }
}

// --- Selectors ---------------------------------------------------------------

export function lowStockItems(state: DemoState): Item[] {
  return state.items.filter((i) => i.onHand < i.min);
}

export function inventoryValueMinor(state: DemoState): number {
  return state.items.reduce((sum, i) => sum + i.onHand * i.unitCostMinor, 0);
}

export function requestTotalMinor(request: PurchaseRequest): number {
  return request.lines.reduce((sum, l) => sum + l.quantity * l.unitCostMinor, 0);
}

export interface Kpis {
  roomsTotal: number;
  roomsOccupied: number;
  /** Whole percent. */
  occupancyPercent: number;
  adrMinor: number;
  revParMinor: number;
  inventoryValueMinor: number;
  lowStock: number;
  pendingApprovals: number;
  openOrders: number;
  roomsToClean: number;
  openWorkOrders: number;
}

export function kpis(state: DemoState): Kpis {
  const roomsTotal = state.rooms.length;
  const roomsOccupied = state.rooms.filter((r) => r.occupants > 0).length;
  return {
    roomsTotal,
    roomsOccupied,
    occupancyPercent: Math.round((roomsOccupied * 100) / roomsTotal),
    adrMinor: state.adrMinor,
    revParMinor: Math.round((state.adrMinor * roomsOccupied) / roomsTotal),
    inventoryValueMinor: inventoryValueMinor(state),
    lowStock: lowStockItems(state).length,
    pendingApprovals: state.requests.filter((r) => r.status === "pending").length,
    openOrders: state.requests.filter((r) => r.status === "ordered").length,
    roomsToClean: state.rooms.filter((r) => r.status === "dirty" || r.status === "in_progress")
      .length,
    openWorkOrders: state.workOrders.filter((w) => w.status !== "verified").length,
  };
}

/** Expected against actual per item, summed over every completed room. */
export function consumptionVariance(
  state: DemoState,
): { itemId: string; expected: number; actual: number }[] {
  const totals = new Map<string, { expected: number; actual: number }>();
  for (const record of state.consumption) {
    const total = totals.get(record.itemId) ?? { expected: 0, actual: 0 };
    totals.set(record.itemId, {
      expected: total.expected + record.expected,
      actual: total.actual + record.actual,
    });
  }
  return [...totals].map(([itemId, total]) => ({ itemId, ...total }));
}
