"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl">
      <div>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your store&apos;s global configurations.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        
        {/* General Settings */}
        <div className="rounded-2xl border border-slate-200 bg-card shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="font-heading text-lg font-bold">General Details</h2>
            <p className="mt-1 text-sm text-muted-foreground">Update your store&apos;s basic information.</p>
          </div>
          <div className="p-6 grid gap-6 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              Store Name
              <input defaultValue="Orvexa Store" className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Contact Email
              <input type="email" defaultValue="admin@orvexa.com" className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Currency
              <select defaultValue="USD" className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Timezone
              <select defaultValue="UTC" className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="UTC">Coordinated Universal Time (UTC)</option>
                <option value="EST">Eastern Standard Time (EST)</option>
                <option value="PST">Pacific Standard Time (PST)</option>
              </select>
            </label>
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-2xl border border-slate-200 bg-card shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="font-heading text-lg font-bold">Email Notifications</h2>
            <p className="mt-1 text-sm text-muted-foreground">Choose what updates you want to receive.</p>
          </div>
          <div className="p-6 grid gap-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="size-4 rounded border-slate-300 text-primary focus:ring-primary" />
              <div>
                <p className="text-sm font-semibold">New Order Received</p>
                <p className="text-xs text-muted-foreground">Get notified when a customer places a new order.</p>
              </div>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="size-4 rounded border-slate-300 text-primary focus:ring-primary" />
              <div>
                <p className="text-sm font-semibold">Low Inventory Alerts</p>
                <p className="text-xs text-muted-foreground">Get notified when a product stock drops below 5.</p>
              </div>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary-hover">
            <Save className="size-4" />
            {isSaved ? "Saved!" : "Save Changes"}
          </button>
        </div>

      </form>
    </div>
  );
}
