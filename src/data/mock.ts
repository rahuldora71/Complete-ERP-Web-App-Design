import type {
  Customer, MeasurementRecord, FabricSample, Order, Garment,
  Payment, Alteration, Worker, Service, Expense, AppUser
} from "../types";

export const currentUser: AppUser = {
  id: "w-001",
  name: "Rajesh Kumar",
  role: "owner",
  employeeCode: "EMP-001",
};

export const workers: Worker[] = [
  { id: "w-001", name: "Rajesh Kumar", role: "owner", phone: "9876500001", employeeCode: "EMP-001", status: "active", specialization: [], joinedAt: "2018-01-01" },
  { id: "w-002", name: "Priya Sharma", role: "manager", phone: "9876500002", employeeCode: "EMP-002", status: "active", specialization: [], joinedAt: "2019-03-15" },
  { id: "w-003", name: "Sunita Patel", role: "receptionist", phone: "9876500003", employeeCode: "EMP-003", status: "active", specialization: [], joinedAt: "2020-06-10" },
  { id: "w-004", name: "Anil Sharma", role: "billing", phone: "9876500004", employeeCode: "EMP-004", status: "active", specialization: [], joinedAt: "2021-01-20" },
  { id: "w-005", name: "Ramesh Verma", role: "worker", phone: "9876500005", employeeCode: "EMP-005", status: "active", specialization: ["Stitching", "Shirt"], joinedAt: "2019-07-01" },
  { id: "w-006", name: "Suresh Yadav", role: "worker", phone: "9876500006", employeeCode: "EMP-006", status: "active", specialization: ["Cutting"], joinedAt: "2020-02-14" },
  { id: "w-007", name: "Meena Joshi", role: "worker", phone: "9876500007", employeeCode: "EMP-007", status: "active", specialization: ["Stitching", "Pant"], joinedAt: "2021-08-05" },
  { id: "w-008", name: "Deepak Singh", role: "worker", phone: "9876500008", employeeCode: "EMP-008", status: "inactive", specialization: ["Finishing"], joinedAt: "2022-04-01" },
];

export const customers: Customer[] = [
  { id: "c-001", code: "SFF-000152", name: "Rahul Dora", phone: "9876543210", email: "rahul.dora@gmail.com", address: "12, MG Road, Pune", createdAt: "2024-01-15", totalOrders: 8, totalSpent: 18500, balance: 800, lastOrderDate: "2026-08-21" },
  { id: "c-002", code: "SFF-000153", name: "Amit Joshi", phone: "9887654321", email: "amitjoshi@yahoo.com", address: "45, Shivaji Nagar, Pune", createdAt: "2024-02-20", totalOrders: 3, totalSpent: 6200, balance: 0, lastOrderDate: "2026-07-10" },
  { id: "c-003", code: "SFF-000154", name: "Vikram Singh", phone: "9765432198", createdAt: "2024-03-05", totalOrders: 12, totalSpent: 28000, balance: 1200, lastOrderDate: "2026-08-18" },
  { id: "c-004", code: "SFF-000155", name: "Sneha Kulkarni", phone: "9812345678", email: "snehakulkarni@hotmail.com", createdAt: "2024-04-12", totalOrders: 5, totalSpent: 12000, balance: 0, lastOrderDate: "2026-07-25" },
  { id: "c-005", code: "SFF-000156", name: "Mohammed Shaikh", phone: "9923456789", address: "78, FC Road, Pune", createdAt: "2024-05-01", totalOrders: 6, totalSpent: 15000, balance: 500, lastOrderDate: "2026-08-15" },
  { id: "c-006", code: "SFF-000157", name: "Pooja Desai", phone: "9834567890", email: "pooja.desai@gmail.com", createdAt: "2024-06-20", totalOrders: 2, totalSpent: 4500, balance: 0, lastOrderDate: "2026-06-30" },
  { id: "c-007", code: "SFF-000158", name: "Ravi Tamboli", phone: "9756789012", createdAt: "2025-01-10", totalOrders: 4, totalSpent: 9200, balance: 300, lastOrderDate: "2026-08-19" },
  { id: "c-008", code: "SFF-000159", name: "Sachin More", phone: "9678901234", createdAt: "2025-03-22", totalOrders: 1, totalSpent: 2300, balance: 1300, lastOrderDate: "2026-08-21" },
];

export const measurements: MeasurementRecord[] = [
  {
    id: "M-00025",
    customerId: "c-001",
    takenBy: "Sunita Patel",
    takenAt: "2026-08-21",
    unit: "inch",
    measurements: { chest: 42, shoulder: 18, sleeveLength: 25, shirtLength: 29, waist: 36, hip: 40, pantWaist: 34, pantLength: 42, inseam: 30, thigh: 22, knee: 16, bottomOpening: 15 },
  },
  {
    id: "M-00018",
    customerId: "c-001",
    takenBy: "Sunita Patel",
    takenAt: "2024-05-10",
    unit: "inch",
    measurements: { chest: 41, shoulder: 17.5, sleeveLength: 24.5, shirtLength: 29, waist: 35, hip: 39, pantWaist: 33, pantLength: 42, inseam: 30 },
  },
  {
    id: "M-00030",
    customerId: "c-002",
    takenBy: "Sunita Patel",
    takenAt: "2026-07-10",
    unit: "inch",
    measurements: { chest: 40, shoulder: 17, sleeveLength: 24, shirtLength: 28, waist: 34, hip: 38, pantWaist: 32, pantLength: 40, inseam: 28 },
  },
  {
    id: "M-00031",
    customerId: "c-003",
    takenBy: "Sunita Patel",
    takenAt: "2026-08-18",
    unit: "inch",
    measurements: { chest: 44, shoulder: 19, sleeveLength: 26, shirtLength: 30, waist: 38, hip: 42, pantWaist: 36, pantLength: 44, inseam: 31, thigh: 23 },
  },
];

export const fabricSamples: FabricSample[] = [
  { id: "FS-004821", bookNumber: "01", pageNumber: "4821", color: "Navy Blue", description: "Premium cotton blend", orderId: "SFF-001025", customerId: "c-001", createdAt: "2026-08-21", status: "in_production" },
  { id: "FS-004822", bookNumber: "01", pageNumber: "4822", color: "Charcoal Grey", description: "Wool blend suiting", orderId: "SFF-001025", customerId: "c-001", createdAt: "2026-08-21", status: "in_production" },
  { id: "FS-004823", bookNumber: "01", pageNumber: "4823", color: "White", description: "Fine cotton shirting", orderId: "SFF-001026", customerId: "c-002", createdAt: "2026-07-10", status: "completed" },
  { id: "FS-004824", bookNumber: "01", pageNumber: "4824", color: "Dark Blue", description: "Denim blend", orderId: "SFF-001027", customerId: "c-003", createdAt: "2026-08-18", status: "in_production" },
  { id: "FS-004825", bookNumber: "01", pageNumber: "4825", color: "Beige", description: "Linen blend", orderId: "SFF-001028", customerId: "c-007", createdAt: "2026-08-19", status: "in_production" },
];

export const orders: Order[] = [
  {
    id: "SFF-001025",
    customerId: "c-001",
    createdAt: "2026-08-21",
    deliveryDate: "2026-08-25",
    status: "stitching",
    subtotal: 2400,
    discount: 100,
    total: 2300,
    paid: 1500,
    balance: 800,
    garments: [
      { id: "SFF-001025-01", orderId: "SFF-001025", garmentNumber: 1, type: "Shirt", fabricSampleId: "FS-004821", price: 850, status: "stitching", workerAssigned: "w-005", unit: "inch", measurements: { chest: 42, shoulder: 18, sleeveLength: 25, shirtLength: 29 }, instructions: "Regular fit" },
      { id: "SFF-001025-02", orderId: "SFF-001025", garmentNumber: 2, type: "Shirt", fabricSampleId: "FS-004821", price: 850, status: "fabric_cut", unit: "inch", measurements: { chest: 42, shoulder: 18, sleeveLength: 25, shirtLength: 31 }, instructions: "+2\" length from standard", adjustments: { shirtLength: 2 } } as any,
      { id: "SFF-001025-03", orderId: "SFF-001025", garmentNumber: 3, type: "Pant", fabricSampleId: "FS-004822", price: 700, status: "waiting_cutting", unit: "inch", measurements: { pantWaist: 34, pantLength: 42, inseam: 30, thigh: 22 } },
    ],
    notes: "Customer prefers slim fit shirts",
  },
  {
    id: "SFF-001026",
    customerId: "c-002",
    createdAt: "2026-07-10",
    deliveryDate: "2026-07-18",
    status: "delivered",
    subtotal: 1700,
    discount: 0,
    total: 1700,
    paid: 1700,
    balance: 0,
    garments: [
      { id: "SFF-001026-01", orderId: "SFF-001026", garmentNumber: 1, type: "Shirt", fabricSampleId: "FS-004823", price: 850, status: "delivered", workerAssigned: "w-005", unit: "inch", measurements: { chest: 40, shoulder: 17, sleeveLength: 24, shirtLength: 28 } },
      { id: "SFF-001026-02", orderId: "SFF-001026", garmentNumber: 2, type: "Pant", fabricSampleId: "FS-004823", price: 850, status: "delivered", workerAssigned: "w-007", unit: "inch", measurements: { pantWaist: 32, pantLength: 40 } },
    ],
  },
  {
    id: "SFF-001027",
    customerId: "c-003",
    createdAt: "2026-08-18",
    deliveryDate: "2026-08-28",
    status: "cutting",
    subtotal: 3600,
    discount: 200,
    total: 3400,
    paid: 2000,
    balance: 1400,
    garments: [
      { id: "SFF-001027-01", orderId: "SFF-001027", garmentNumber: 1, type: "Kurta", fabricSampleId: "FS-004824", price: 900, status: "cutting", workerAssigned: "w-006", unit: "inch", measurements: { chest: 44, shoulder: 19, shirtLength: 40 } },
      { id: "SFF-001027-02", orderId: "SFF-001027", garmentNumber: 2, type: "Pant", fabricSampleId: "FS-004824", price: 700, status: "waiting_cutting", unit: "inch", measurements: { pantWaist: 36, pantLength: 44 } },
      { id: "SFF-001027-03", orderId: "SFF-001027", garmentNumber: 3, type: "Shirt", fabricSampleId: "FS-004824", price: 850, status: "waiting_cutting", unit: "inch", measurements: { chest: 44, shoulder: 19, sleeveLength: 26 } },
      { id: "SFF-001027-04", orderId: "SFF-001027", garmentNumber: 4, type: "Shirt", fabricSampleId: "FS-004824", price: 850, status: "confirmed", unit: "inch", measurements: { chest: 44, shoulder: 19, sleeveLength: 26 } },
    ],
  },
  {
    id: "SFF-001028",
    customerId: "c-007",
    createdAt: "2026-08-19",
    deliveryDate: "2026-08-27",
    status: "quality_check",
    subtotal: 1550,
    discount: 0,
    total: 1550,
    paid: 800,
    balance: 750,
    garments: [
      { id: "SFF-001028-01", orderId: "SFF-001028", garmentNumber: 1, type: "Kurta", fabricSampleId: "FS-004825", price: 900, status: "quality_check", workerAssigned: "w-005", unit: "inch", measurements: { chest: 42, shoulder: 18.5, shirtLength: 38 } },
      { id: "SFF-001028-02", orderId: "SFF-001028", garmentNumber: 2, type: "Pant", fabricSampleId: "FS-004825", price: 650, status: "ready", workerAssigned: "w-007", unit: "inch", measurements: { pantWaist: 34, pantLength: 42 } },
    ],
  },
  {
    id: "SFF-001029",
    customerId: "c-008",
    createdAt: "2026-08-21",
    deliveryDate: "2026-08-30",
    status: "confirmed",
    subtotal: 2400,
    discount: 100,
    total: 2300,
    paid: 1000,
    balance: 1300,
    garments: [
      { id: "SFF-001029-01", orderId: "SFF-001029", garmentNumber: 1, type: "Shirt", fabricSampleId: "FS-004821", price: 850, status: "confirmed", unit: "inch", measurements: { chest: 40, shoulder: 17 } },
      { id: "SFF-001029-02", orderId: "SFF-001029", garmentNumber: 2, type: "Shirt", fabricSampleId: "FS-004821", price: 850, status: "confirmed", unit: "inch", measurements: { chest: 40, shoulder: 17 } },
      { id: "SFF-001029-03", orderId: "SFF-001029", garmentNumber: 3, type: "Pant", fabricSampleId: "FS-004821", price: 700, status: "confirmed", unit: "inch", measurements: { pantWaist: 32 } },
    ],
  },
];

export const payments: Payment[] = [
  { id: "PAY-000121", orderId: "SFF-001025", customerId: "c-001", amount: 1000, method: "upi", date: "2026-08-21" },
  { id: "PAY-000122", orderId: "SFF-001025", customerId: "c-001", amount: 500, method: "cash", date: "2026-08-23" },
  { id: "PAY-000123", orderId: "SFF-001026", customerId: "c-002", amount: 1000, method: "upi", date: "2026-07-10" },
  { id: "PAY-000124", orderId: "SFF-001026", customerId: "c-002", amount: 700, method: "cash", date: "2026-07-18" },
  { id: "PAY-000125", orderId: "SFF-001027", customerId: "c-003", amount: 2000, method: "upi", date: "2026-08-18" },
  { id: "PAY-000126", orderId: "SFF-001028", customerId: "c-007", amount: 800, method: "cash", date: "2026-08-19" },
  { id: "PAY-000127", orderId: "SFF-001029", customerId: "c-008", amount: 1000, method: "upi", date: "2026-08-21" },
];

export const alterations: Alteration[] = [
  { id: "ALT-000052", orderId: "SFF-001025", garmentId: "SFF-001025-01", customerId: "c-001", issue: "Sleeve too long", field: "sleeveLength", oldValue: "25\"", adjustment: "-1\"", newValue: "24\"", assignedWorker: "w-005", status: "in_progress", createdAt: "2026-08-22" },
  { id: "ALT-000047", orderId: "SFF-001026", garmentId: "SFF-001026-02", customerId: "c-002", issue: "Pant waist too loose", field: "pantWaist", oldValue: "32\"", adjustment: "-0.5\"", newValue: "31.5\"", assignedWorker: "w-007", status: "completed", createdAt: "2026-07-20", completedAt: "2026-07-21" },
  { id: "ALT-000051", orderId: "SFF-001027", garmentId: "SFF-001027-01", customerId: "c-003", issue: "Kurta length short", field: "shirtLength", oldValue: "40\"", adjustment: "+1.5\"", newValue: "41.5\"", status: "pending", createdAt: "2026-08-20" },
];

export const services: Service[] = [
  { id: "svc-001", name: "Shirt Stitching", price: 850, category: "Upper Body", active: true },
  { id: "svc-002", name: "Pant Stitching", price: 700, category: "Lower Body", active: true },
  { id: "svc-003", name: "Kurta Stitching", price: 900, category: "Upper Body", active: true },
  { id: "svc-004", name: "Salwar Stitching", price: 600, category: "Lower Body", active: true },
  { id: "svc-005", name: "Coat Stitching", price: 2500, category: "Formal", active: true },
  { id: "svc-006", name: "Waistcoat", price: 1200, category: "Formal", active: true },
  { id: "svc-007", name: "Sherwani", price: 4500, category: "Ethnic", active: true },
  { id: "svc-008", name: "Blazer", price: 3000, category: "Formal", active: true },
  { id: "svc-009", name: "Nehru Jacket", price: 1500, category: "Ethnic", active: true },
  { id: "svc-010", name: "Simple Alteration", price: 150, category: "Alteration", active: true },
  { id: "svc-011", name: "Major Alteration", price: 350, category: "Alteration", active: true },
];

export const expenses: Expense[] = [
  { id: "exp-001", category: "Rent", description: "Monthly shop rent", amount: 25000, date: "2026-08-01", addedBy: "Rajesh Kumar" },
  { id: "exp-002", category: "Electricity", description: "Electricity bill", amount: 3200, date: "2026-08-05", addedBy: "Rajesh Kumar" },
  { id: "exp-003", category: "Worker Payment", description: "Worker wages - Ramesh", amount: 15000, date: "2026-08-21", addedBy: "Rajesh Kumar" },
  { id: "exp-004", category: "Machine Maintenance", description: "Sewing machine service", amount: 800, date: "2026-08-15", addedBy: "Priya Sharma" },
  { id: "exp-005", category: "Packaging", description: "Packaging materials", amount: 500, date: "2026-08-18", addedBy: "Priya Sharma" },
  { id: "exp-006", category: "Transport", description: "Fabric pickup transport", amount: 300, date: "2026-08-20", addedBy: "Priya Sharma" },
];

export const garmentTypes = ["Shirt", "Pant", "Kurta", "Salwar", "Coat", "Blazer", "Waistcoat", "Sherwani", "Nehru Jacket", "Shorts", "Churidar"];

export const STATUS_LABELS: Record<string, string> = {
  draft: "Draft",
  confirmed: "Confirmed",
  waiting_cutting: "Waiting for Cutting",
  cutting: "Cutting",
  fabric_cut: "Fabric Cut",
  stitching: "Stitching",
  finishing: "Finishing",
  quality_check: "Quality Check",
  alteration: "Alteration",
  ready: "Ready",
  delivered: "Delivered",
  cancelled: "Cancelled",
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  customer_check: "Customer Check",
};

export const PRODUCTION_STAGES = [
  "confirmed", "waiting_cutting", "cutting", "fabric_cut",
  "stitching", "finishing", "quality_check", "ready", "delivered"
];
