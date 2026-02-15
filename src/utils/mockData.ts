import type { Booking } from "../types";

const FIRST_NAMES = [
  "James", "Emma", "Liam", "Olivia", "Noah", "Ava", "William", "Sophia",
  "Benjamin", "Isabella", "Lucas", "Mia", "Henry", "Charlotte", "Alexander",
  "Amelia", "Daniel", "Harper", "Matthew", "Evelyn", "Jack", "Abigail",
  "Owen", "Emily", "Sebastian", "Ella", "Ethan", "Scarlett", "Aiden", "Grace",
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez",
  "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Clark", "Lewis", "Robinson",
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

function randomContact() {
  const first = pick(FIRST_NAMES);
  const last = pick(LAST_NAMES);
  const name = `${first} ${last}`;
  const email = `${first.toLowerCase()}.${last.toLowerCase()}@example.com`;
  return { name, email };
}

export function generateMockBookings(): Booking[] {
  const bookings: Booking[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let id = 1;

  // Generate 15–20 random bookings spread across the next 60 days
  const count = randomInt(15, 20);
  for (let i = 0; i < count; i++) {
    const startOffset = randomInt(1, 50);
    const duration = randomInt(3, 14);
    const start = addDays(today, startOffset);
    const end = addDays(start, duration);
    const { name, email } = randomContact();

    bookings.push({
      id: `mock-${id++}`,
      unitId: randomInt(1, 10),
      startDate: formatDate(start),
      endDate: formatDate(end),
      name,
      email,
    });
  }

  // Create a guaranteed "fully booked" cluster: all 10 units occupied for 2–3 days
  const clusterStart = addDays(today, randomInt(10, 20));
  const clusterEnd = addDays(clusterStart, 2);
  for (let unit = 1; unit <= 10; unit++) {
    const { name, email } = randomContact();
    bookings.push({
      id: `mock-${id++}`,
      unitId: unit,
      startDate: formatDate(clusterStart),
      endDate: formatDate(clusterEnd),
      name,
      email,
    });
  }

  console.log("=== Mock Bookings ===");
  console.table(
    bookings.map((b) => ({
      id: b.id,
      unit: b.unitId,
      start: b.startDate,
      end: b.endDate,
      name: b.name,
    }))
  );
  console.log(
    `Fully booked cluster: ${formatDate(clusterStart)} – ${formatDate(clusterEnd)}`
  );

  return bookings;
}
