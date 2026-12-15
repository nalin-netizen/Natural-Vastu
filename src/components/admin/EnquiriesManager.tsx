"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CourseEnquiryRecord, ProductEnquiryRecord } from "@/types/database";

export function EnquiriesManager({
  productEnquiries,
  courseEnquiries,
}: {
  productEnquiries: ProductEnquiryRecord[];
  courseEnquiries: CourseEnquiryRecord[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"products" | "courses">("products");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const updateStatus = async (
    kind: "product" | "course",
    id: string,
    status: string
  ) => {
    setUpdatingId(id);
    try {
      await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, id, status }),
      });
      router.refresh();
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`rounded-full px-5 py-2 text-[13.5px] font-semibold ${
            tab === "products"
              ? "bg-[#003F42] text-white"
              : "border border-[#DFE3E1] bg-white text-[#080808]"
          }`}
        >
          Product Enquiries ({productEnquiries.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("courses")}
          className={`rounded-full px-5 py-2 text-[13.5px] font-semibold ${
            tab === "courses"
              ? "bg-[#003F42] text-white"
              : "border border-[#DFE3E1] bg-white text-[#080808]"
          }`}
        >
          Course Enquiries ({courseEnquiries.length})
        </button>
      </div>

      {tab === "products" ? (
        <div className="overflow-x-auto rounded-[4px] border border-[#DFE3E1] bg-white">
          {productEnquiries.length === 0 ? (
            <p className="p-8 text-center text-[14px] text-[#555B5B]">
              No product enquiries submitted yet.
            </p>
          ) : (
            <table className="w-full text-left text-[13.5px]">
              <thead className="border-b border-[#DFE3E1] bg-[#F8F8F6] text-[11.5px] text-[#555B5B] uppercase">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE3E1]">
                {productEnquiries.map((pe) => (
                  <tr key={pe.id}>
                    <td className="px-4 py-3 font-mono text-[12px] text-[#005B5D]">
                      {pe.reference_code}
                    </td>
                    <td className="px-4 py-3 font-medium">{pe.product_name}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{pe.full_name}</p>
                      <p className="text-[12px] text-[#555B5B]">
                        {pe.mobile_number} · {pe.city}
                      </p>
                    </td>
                    <td className="px-4 py-3">{pe.quantity}</td>
                    <td className="px-4 py-3">
                      <select
                        disabled={updatingId === pe.id}
                        value={pe.status}
                        onChange={(e) => updateStatus("product", pe.id, e.target.value)}
                        className="rounded border border-[#DFE3E1] bg-white px-2.5 py-1 text-[13px]"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[4px] border border-[#DFE3E1] bg-white">
          {courseEnquiries.length === 0 ? (
            <p className="p-8 text-center text-[14px] text-[#555B5B]">
              No course enquiries submitted yet.
            </p>
          ) : (
            <table className="w-full text-left text-[13.5px]">
              <thead className="border-b border-[#DFE3E1] bg-[#F8F8F6] text-[11.5px] text-[#555B5B] uppercase">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Course</th>
                  <th className="px-4 py-3">Applicant</th>
                  <th className="px-4 py-3">Notes</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE3E1]">
                {courseEnquiries.map((ce) => (
                  <tr key={ce.id}>
                    <td className="px-4 py-3 font-mono text-[12px] text-[#005B5D]">
                      {ce.reference_code}
                    </td>
                    <td className="px-4 py-3 font-medium">{ce.course_title}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{ce.full_name}</p>
                      <p className="text-[12px] text-[#555B5B]">
                        {ce.mobile_number} · {ce.city}
                      </p>
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 text-[#555B5B]">
                      {ce.background_notes || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        disabled={updatingId === ce.id}
                        value={ce.status}
                        onChange={(e) => updateStatus("course", ce.id, e.target.value)}
                        className="rounded border border-[#DFE3E1] bg-white px-2.5 py-1 text-[13px]"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Enrolled">Enrolled</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
