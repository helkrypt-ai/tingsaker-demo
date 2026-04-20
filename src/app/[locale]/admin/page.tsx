import { useLocale } from "next-intl";
import Link from "next/link";
import {
  Home,
  FileText,
  Eye,
  TrendingUp,
  Calendar,
  Star,
  ArrowUpRight,
} from "lucide-react";

export default function AdminDashboard() {
  const locale = useLocale();

  const stats = [
    { label: "Hytter publisert", value: "4", icon: Home, color: "bg-blue-50 text-blue-600" },
    { label: "Blogginnlegg", value: "3", icon: FileText, color: "bg-green-50 text-green-600" },
    { label: "Sidevisninger (i dag)", value: "247", icon: Eye, color: "bg-purple-50 text-purple-600" },
    { label: "Anmeldelsessnitt", value: "4.8★", icon: Star, color: "bg-yellow-50 text-yellow-600" },
  ];

  const recentActivity = [
    { text: "Ny hytte-forespørsel via Visbook", time: "2 min siden", type: "booking" },
    { text: "Blogginnlegg publisert: Topp 5 aktiviteter", time: "1 time siden", type: "blog" },
    { text: "Ny gjesteanmeldelse (5 stjerner)", time: "3 timer siden", type: "review" },
    { text: "Sesongen 2026 åpnet for booking", time: "1 dag siden", type: "system" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold text-[var(--color-forest)]">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">God morgen! Her er en oversikt over Tingsaker Familiecamping.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100">
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-[var(--color-forest)]">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick actions */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h2 className="font-semibold text-[var(--color-forest)] mb-4">Hurtiglenker</h2>
          <div className="space-y-2">
            {[
              { label: "Legg til blogginnlegg", href: `/${locale}/admin/blogg`, icon: FileText },
              { label: "Oppdater hytte-info", href: `/${locale}/admin/hytter`, icon: Home },
              { label: "Se nettside live", href: `/${locale}`, icon: Eye },
              { label: "Visbook-booking", href: "https://reservations.visbook.com/8274", icon: Calendar, external: true },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <Icon className="w-4 h-4 text-[var(--color-teal)]" />
                  <span className="text-sm text-gray-700">{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h2 className="font-semibold text-[var(--color-forest)] mb-4">Siste aktivitet</h2>
          <div className="space-y-3">
            {recentActivity.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                <div className="w-2 h-2 bg-[var(--color-teal)] rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-700">{item.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Season info */}
      <div className="mt-6 bg-[var(--color-teal)] text-white rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading text-lg font-semibold mb-1">Sesong 2026</h3>
            <p className="text-white/80 text-sm">11. april – 1. september · Booking åpen via Visbook</p>
          </div>
          <a
            href="https://reservations.visbook.com/8274"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-white text-[var(--color-teal)] rounded-lg text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            Åpne Visbook
          </a>
        </div>
      </div>
    </div>
  );
}
