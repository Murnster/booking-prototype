import { useState } from "react";
import { isRangeAvailable } from "../utils/availability";
import type { Booking } from "../types";

interface AdminPanelProps {
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
}

export default function AdminPanel({ bookings, setBookings }: AdminPanelProps) {
  const [filterStart, setFilterStart] = useState("");
  const [filterEnd, setFilterEnd] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Booking>>({});
  const [editError, setEditError] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const sorted = [...bookings].sort(
    (a, b) => a.startDate.localeCompare(b.startDate)
  );

  const filtered = sorted.filter((b) => {
    if (!filterStart && !filterEnd) return true;
    const bStart = b.startDate;
    const bEnd = b.endDate;
    if (filterStart && filterEnd) {
      return bStart <= filterEnd && bEnd >= filterStart;
    }
    if (filterStart) return bEnd >= filterStart;
    return bStart <= filterEnd;
  });

  function handleDelete(id: string) {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    setDeletingId(null);
    setExpandedId(null);
  }

  function startEditing(booking: Booking) {
    setEditingId(booking.id);
    setEditForm({ ...booking });
    setEditError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditForm({});
    setEditError("");
  }

  function saveEdit() {
    if (!editingId || !editForm.startDate || !editForm.endDate) return;

    if (editForm.startDate > editForm.endDate) {
      setEditError("Start date must be before end date.");
      return;
    }

    const others = bookings.filter((b) => b.id !== editingId);
    if (!isRangeAvailable(editForm.startDate, editForm.endDate, others)) {
      setEditError("Date range conflicts with existing bookings (all units full).");
      return;
    }

    setBookings((prev) =>
      prev.map((b) =>
        b.id === editingId
          ? {
              ...b,
              unitId: editForm.unitId ?? b.unitId,
              startDate: editForm.startDate ?? b.startDate,
              endDate: editForm.endDate ?? b.endDate,
              name: editForm.name ?? b.name,
              email: editForm.email ?? b.email,
              address: editForm.address ?? b.address,
            }
          : b
      )
    );
    cancelEditing();
  }

  function toggleExpand(id: string) {
    if (editingId === id) return;
    setExpandedId(expandedId === id ? null : id);
    setDeletingId(null);
  }

  return (
    <section className="py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Admin &mdash; Manage Bookings
        </h2>

        {/* Date range filter */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-end gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Filter from
            </label>
            <input
              type="date"
              value={filterStart}
              onChange={(e) => setFilterStart(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Filter to
            </label>
            <input
              type="date"
              value={filterEnd}
              onChange={(e) => setFilterEnd(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          {(filterStart || filterEnd) && (
            <button
              onClick={() => {
                setFilterStart("");
                setFilterEnd("");
              }}
              className="text-sm text-blue-600 hover:text-blue-800 pb-2"
            >
              Clear filter
            </button>
          )}
          <span className="text-sm text-slate-500 pb-2">
            {filtered.length} booking{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Desktop: table view */}
        <div className="hidden md:block bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-slate-600">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Unit</th>
                  <th className="px-4 py-3 font-medium">Start</th>
                  <th className="px-4 py-3 font-medium">End</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((booking) => (
                  <tr key={booking.id}>
                    {editingId === booking.id ? (
                      <td colSpan={7} className="px-4 py-4">
                        <EditForm
                          editForm={editForm}
                          setEditForm={setEditForm}
                          editError={editError}
                          onSave={saveEdit}
                          onCancel={cancelEditing}
                        />
                      </td>
                    ) : (
                      <>
                        <td className="px-4 py-3 text-slate-500 font-mono text-xs">
                          {booking.id}
                        </td>
                        <td className="px-4 py-3">{booking.unitId}</td>
                        <td className="px-4 py-3">{booking.startDate}</td>
                        <td className="px-4 py-3">{booking.endDate}</td>
                        <td className="px-4 py-3">
                          {booking.name || <span className="text-slate-400">&mdash;</span>}
                        </td>
                        <td className="px-4 py-3">
                          {booking.email || <span className="text-slate-400">&mdash;</span>}
                        </td>
                        <td className="px-4 py-3 text-right space-x-2">
                          <ActionButtons
                            bookingId={booking.id}
                            deletingId={deletingId}
                            onEdit={() => startEditing(booking)}
                            onDeleteStart={() => setDeletingId(booking.id)}
                            onDeleteConfirm={() => handleDelete(booking.id)}
                            onDeleteCancel={() => setDeletingId(null)}
                          />
                        </td>
                      </>
                    )}
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-slate-400"
                    >
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile: card view */}
        <div className="md:hidden space-y-3">
          {filtered.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              {/* Card header — always visible, tappable */}
              <button
                onClick={() => toggleExpand(booking.id)}
                className="w-full px-4 py-3 flex items-center justify-between text-left"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {booking.name || "No name"}
                  </p>
                  <p className="text-xs text-slate-500">
                    Unit {booking.unitId} &middot; {booking.startDate} &rarr; {booking.endDate}
                  </p>
                </div>
                <svg
                  className={`w-5 h-5 text-slate-400 shrink-0 ml-2 transition-transform ${
                    expandedId === booking.id ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded details */}
              {expandedId === booking.id && (
                <div className="border-t border-slate-100 px-4 py-3 space-y-3">
                  {editingId === booking.id ? (
                    <EditForm
                      editForm={editForm}
                      setEditForm={setEditForm}
                      editError={editError}
                      onSave={saveEdit}
                      onCancel={cancelEditing}
                    />
                  ) : (
                    <>
                      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        <dt className="text-slate-500">ID</dt>
                        <dd className="font-mono text-xs text-slate-700">{booking.id}</dd>
                        <dt className="text-slate-500">Unit</dt>
                        <dd>{booking.unitId}</dd>
                        <dt className="text-slate-500">Start</dt>
                        <dd>{booking.startDate}</dd>
                        <dt className="text-slate-500">End</dt>
                        <dd>{booking.endDate}</dd>
                        <dt className="text-slate-500">Name</dt>
                        <dd>{booking.name || <span className="text-slate-400">&mdash;</span>}</dd>
                        <dt className="text-slate-500">Email</dt>
                        <dd className="truncate">{booking.email || <span className="text-slate-400">&mdash;</span>}</dd>
                        {booking.address && (
                          <>
                            <dt className="text-slate-500">Address</dt>
                            <dd>{booking.address}</dd>
                          </>
                        )}
                      </dl>
                      <div className="flex gap-3 pt-1">
                        <ActionButtons
                          bookingId={booking.id}
                          deletingId={deletingId}
                          onEdit={() => startEditing(booking)}
                          onDeleteStart={() => setDeletingId(booking.id)}
                          onDeleteConfirm={() => handleDelete(booking.id)}
                          onDeleteCancel={() => setDeletingId(null)}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 px-4 py-8 text-center text-slate-400">
              No bookings found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ActionButtons({
  bookingId,
  deletingId,
  onEdit,
  onDeleteStart,
  onDeleteConfirm,
  onDeleteCancel,
}: {
  bookingId: string;
  deletingId: string | null;
  onEdit: () => void;
  onDeleteStart: () => void;
  onDeleteConfirm: () => void;
  onDeleteCancel: () => void;
}) {
  if (deletingId === bookingId) {
    return (
      <>
        <span className="text-sm text-slate-600 mr-2">Are you sure?</span>
        <button
          onClick={onDeleteConfirm}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Confirm
        </button>
        <button
          onClick={onDeleteCancel}
          className="text-slate-500 hover:text-slate-700 text-sm"
        >
          Cancel
        </button>
      </>
    );
  }
  return (
    <>
      <button
        onClick={onEdit}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
      >
        Edit
      </button>
      <button
        onClick={onDeleteStart}
        className="text-red-600 hover:text-red-800 text-sm font-medium"
      >
        Delete
      </button>
    </>
  );
}

function EditForm({
  editForm,
  setEditForm,
  editError,
  onSave,
  onCancel,
}: {
  editForm: Partial<Booking>;
  setEditForm: React.Dispatch<React.SetStateAction<Partial<Booking>>>;
  editError: string;
  onSave: () => void;
  onCancel: () => void;
}) {
  function update(field: keyof Booking, value: string | number) {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Unit
          </label>
          <input
            type="number"
            min={1}
            max={10}
            value={editForm.unitId ?? ""}
            onChange={(e) => update("unitId", Number(e.target.value))}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Start date
          </label>
          <input
            type="date"
            value={editForm.startDate ?? ""}
            onChange={(e) => update("startDate", e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            End date
          </label>
          <input
            type="date"
            value={editForm.endDate ?? ""}
            onChange={(e) => update("endDate", e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Name
          </label>
          <input
            type="text"
            value={editForm.name ?? ""}
            onChange={(e) => update("name", e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Email
          </label>
          <input
            type="email"
            value={editForm.email ?? ""}
            onChange={(e) => update("email", e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Address
          </label>
          <input
            type="text"
            value={editForm.address ?? ""}
            onChange={(e) => update("address", e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div>
      {editError && (
        <p className="text-sm text-red-600">{editError}</p>
      )}
      <div className="flex gap-2">
        <button
          onClick={onSave}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm hover:bg-slate-200"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
