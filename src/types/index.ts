export type Role = "owner" | "manager" | "receptionist" | "billing" | "worker";

export type GarmentStatus =
  | "draft"
  | "confirmed"
  | "waiting_cutting"
  | "cutting"
  | "fabric_cut"
  | "stitching"
  | "finishing"
  | "quality_check"
  | "alteration"
  | "ready"
  | "delivered"
  | "cancelled";

export type OrderStatus = GarmentStatus;

export type AlterationStatus =
  | "pending"
  | "in_progress"
  | "quality_check"
  | "customer_check"
  | "ready"
  | "completed";

export type PaymentMethod = "cash" | "upi" | "card" | "bank_transfer" | "other";

export interface Customer {
  id: string;
  code: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  createdAt: string;
  totalOrders: number;
  totalSpent: number;
  balance: number;
  lastOrderDate?: string;
}

export interface Measurements {
  // Upper body
  chest?: number;
  waist?: number;
  hip?: number;
  shoulder?: number;
  neck?: number;
  armLength?: number;
  sleeveLength?: number;
  bicep?: number;
  wrist?: number;
  armhole?: number;
  shirtLength?: number;
  frontLength?: number;
  backLength?: number;
  // Lower body
  pantWaist?: number;
  pantLength?: number;
  inseam?: number;
  outseam?: number;
  thigh?: number;
  knee?: number;
  bottomOpening?: number;
  rise?: number;
}

export interface MeasurementRecord {
  id: string;
  customerId: string;
  takenBy: string;
  takenAt: string;
  measurements: Measurements;
  unit: "cm" | "inch";
  notes?: string;
}

export interface FabricSample {
  id: string;
  bookNumber: string;
  pageNumber: string;
  color?: string;
  description?: string;
  orderId: string;
  customerId: string;
  createdAt: string;
  status: "pending" | "in_production" | "completed";
}

export interface GarmentMeasurement extends Measurements {
  baseFrom?: string;
  adjustments?: Partial<Record<keyof Measurements, number>>;
}

export interface Garment {
  id: string;
  orderId: string;
  garmentNumber: number;
  type: string;
  fabricSampleId: string;
  price: number;
  status: GarmentStatus;
  measurements: GarmentMeasurement;
  unit: "cm" | "inch";
  workerAssigned?: string;
  cuttingWorker?: string;
  notes?: string;
  instructions?: string;
}

export interface Order {
  id: string;
  customerId: string;
  createdAt: string;
  deliveryDate: string;
  status: OrderStatus;
  garments: Garment[];
  subtotal: number;
  discount: number;
  total: number;
  paid: number;
  balance: number;
  notes?: string;
}

export interface Payment {
  id: string;
  orderId: string;
  customerId: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  notes?: string;
}

export interface Alteration {
  id: string;
  orderId: string;
  garmentId: string;
  customerId: string;
  issue: string;
  field?: string;
  oldValue?: string;
  adjustment?: string;
  newValue?: string;
  assignedWorker?: string;
  status: AlterationStatus;
  createdAt: string;
  completedAt?: string;
}

export interface Worker {
  id: string;
  name: string;
  role: Role;
  phone: string;
  employeeCode: string;
  status: "active" | "inactive";
  specialization: string[];
  joinedAt: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  category: string;
  active: boolean;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  addedBy: string;
}

export interface AppUser {
  id: string;
  name: string;
  role: Role;
  employeeCode: string;
}
