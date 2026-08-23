import { useState } from "react";
import { Plus, Edit2, Phone } from "lucide-react";
import { workers } from "../data/mock";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { useToast } from "../components/ui/Toast";

const ROLE_COLORS: Record<string, string> = {
  owner: "bg-purple-100 text-purple-700 border-purple-200",
  manager: "bg-blue-100 text-blue-700 border-blue-200",
  receptionist: "bg-green-100 text-green-700 border-green-200",
  billing: "bg-amber-100 text-amber-700 border-amber-200",
  worker: "bg-gray-100 text-gray-700 border-gray-200",
};

export default function StaffPage() {
  const { toast } = useToast();
  const [showDialog, setShowDialog] = useState(false);
  const [editStaff, setEditStaff] = useState<any>(null);

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[900px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Staff</h1>
          <p className="text-sm text-[var(--muted-foreground)]">{workers.length} staff members</p>
        </div>
        <Button variant="accent" size="sm" onClick={() => { setEditStaff(null); setShowDialog(true); }}>
          <Plus size={14} /> Add Staff
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {workers.map((staff) => (
          <Card key={staff.id} className={cn(staff.status === "inactive" && "opacity-60")}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-semibold">
                  {staff.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{staff.name}</div>
                  <div className="text-xs font-mono text-[var(--muted-foreground)]">{staff.employeeCode}</div>
                </div>
              </div>
              <button
                onClick={() => { setEditStaff(staff); setShowDialog(true); }}
                className="p-1.5 rounded text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
              >
                <Edit2 size={13} />
              </button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded border capitalize", ROLE_COLORS[staff.role])}>
                {staff.role}
              </span>
              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded border",
                staff.status === "active" ? "bg-green-100 text-green-700 border-green-200" : "bg-gray-100 text-gray-700 border-gray-200")}>
                {staff.status.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-[var(--muted-foreground)]">
              <Phone size={11} />
              {staff.phone}
            </div>
          </Card>
        ))}
      </div>

      {/* Dialog */}
      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDialog(false)} />
          <div className="relative bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] p-6 w-full max-w-sm shadow-xl">
            <h2 className="text-base font-semibold mb-4">{editStaff ? "Edit Staff" : "Add Staff Member"}</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Full Name</label>
                <input defaultValue={editStaff?.name} className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Phone</label>
                <input defaultValue={editStaff?.phone} className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Role</label>
                <select defaultValue={editStaff?.role || "worker"} className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none">
                  {["owner", "manager", "receptionist", "billing", "worker"].map(r => <option key={r} value={r} className="capitalize">{r}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => setShowDialog(false)}>Cancel</Button>
              <Button variant="accent" size="sm" className="flex-1" onClick={() => {
                toast(editStaff ? "Staff updated." : "Staff added.");
                setShowDialog(false);
              }}>
                {editStaff ? "Update" : "Add"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
