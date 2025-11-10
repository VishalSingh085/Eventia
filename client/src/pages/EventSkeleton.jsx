import React from "react";

export default function EventSkeleton() {
  return (
    <div className="bg-gradient-to-br from-[#0b1120] to-[#101833] rounded-2xl border border-slate-700 overflow-hidden animate-pulse">
      <div className="w-full h-52 bg-slate-700/40" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-slate-700/50 rounded w-3/4"></div>
        <div className="h-4 bg-slate-700/40 rounded w-1/2"></div>
        <div className="h-4 bg-slate-700/40 rounded w-2/3"></div>
        <div className="flex justify-between items-center mt-4">
          <div className="h-8 w-24 bg-slate-700/50 rounded"></div>
          <div className="h-4 w-12 bg-slate-700/50 rounded"></div>
        </div>
      </div>
    </div>
  );
}
