import React, { useState } from "react";
import {
  Calendar,
  Users,
  BookOpen,
  LayoutDashboard,
  Settings,
  Search,
  Bell,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Plus,
  Send,
  Download,
  History,
  Wifi,
  SlidersHorizontal
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

// --- DATA DUMMY ---
const INITIAL_CLASSES = Array.from({ length: 39 }, (_, i) => ({ name: `Kelas ${i + 1}`, major: 'TKR' }));
const INITIAL_TEACHERS = Array.from({ length: 50 }, (_, i) => ({ code: `G${i}`, name: `Guru ${i}` }));
const INITIAL_SUBJECTS = Array.from({ length: 36 }, (_, i) => ({ name: `Mapel ${i}`, isBlock: i % 5 === 0 }));

const loadDistribution = [
  { name: 'G14', total: 36 },
  { name: 'G30', total: 32 },
  { name: 'G105', total: 28 },
  { name: 'GHF', total: 24 },
  { name: 'G76', total: 20 },
  { name: 'G118', total: 18 },
  { name: 'G122', total: 16 },
  { name: 'GFK', total: 14 },
  { name: 'G133', total: 12 },
  { name: 'GVT', total: 10 },
];

const subjectComposition = [
  { name: 'Teori Reguler', value: 28 },
  { name: 'Praktik / Blok', value: 8 },
];

// --- KOMPONEN UTAMA ---
export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const classes = INITIAL_CLASSES;
  const teachers = INITIAL_TEACHERS;
  const subjects = INITIAL_SUBJECTS;

  const NavItem = ({ id, icon: Icon, label, badge }) => {
    const isActive = activeTab === id;
    return (
      <button
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center justify-between px-4 py-3 mb-1.5 rounded-xl transition-all font-medium text-sm ${isActive
            ? "bg-[#bef264] text-[#14532d] shadow-sm font-bold"
            : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          }`}
      >
        <div className="flex items-center gap-3">
          <Icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "text-[#14532d]" : "text-slate-400"} />
          {label}
        </div>
        {badge && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-800 font-sans overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-[260px] bg-[#f4fbf6] border-r border-slate-200 flex flex-col shrink-0 hidden lg:flex">
        {/* Logo */}
        <div className="flex items-center gap-3 px-8 h-[90px] shrink-0">
          <div className="flex gap-1 flex-wrap w-6">
            <div className="w-2.5 h-2.5 bg-[#166534] rounded-sm rounded-tl-lg"></div>
            <div className="w-2.5 h-2.5 bg-[#166534] rounded-sm rounded-tr-lg"></div>
            <div className="w-2.5 h-2.5 bg-[#166534] rounded-sm rounded-bl-lg"></div>
            <div className="w-2.5 h-2.5 bg-[#bef264] rounded-sm rounded-br-lg"></div>
          </div>
          <span className="font-black text-[#166534] text-lg tracking-wide uppercase">
            Schedule
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 overflow-y-auto custom-scrollbar pt-2">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />

          <div className="mt-6 mb-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Data Master
          </div>
          <NavItem id="kelas" icon={Users} label="Data Kelas" />
          <NavItem id="guru" icon={Users} label="Data Guru" />
          <NavItem id="mapel" icon={BookOpen} label="Mata Pelajaran" />
          <NavItem id="ruangan" icon={LayoutDashboard} label="Ruangan" />

          <div className="mt-6 mb-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Sistem
          </div>
          <NavItem id="pesan" icon={MessageSquare} label="Pesan" badge="99" />
          <NavItem id="generate" icon={Calendar} label="Generate Jadwal" />
          <NavItem id="pengaturan" icon={Settings} label="Pengaturan" />
        </nav>

        {/* Bottom Footer */}
        <div className="p-6 border-t border-slate-100">
          <div className="text-center">
            <p className="text-[10px] text-slate-400 font-medium">Copyright © 2026 TimeSchedule</p>
          </div>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Header */}
        <header className="h-[90px] flex items-center justify-between px-8 shrink-0 bg-[#f8fafc]">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Dashboard
          </h1>

          <div className="flex items-center gap-6">
            {/* Search */}
            <div className="relative hidden md:block w-[300px]">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari data..."
                className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:border-[#bef264] focus:ring-2 focus:ring-[#bef264]/20 transition-all shadow-sm"
              />
            </div>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm transition-all relative">
                <MessageSquare size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm transition-all relative">
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <span className="text-sm font-bold text-slate-700 hidden sm:block">Administrator</span>
              <div className="w-10 h-10 rounded-full bg-[#bef264] text-[#14532d] flex items-center justify-center font-bold shadow-sm border-2 border-white">
                AU
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">

          {/* Container max-width agar tidak melebar berlebihan di layar besar */}
          <div className="max-w-[1600px] mx-auto flex flex-col xl:flex-row gap-6">

            {/* === KIRI (MAIN CONTENT) === */}
            <div className="flex-1 flex flex-col gap-6 min-w-0">

              {/* Row 1: Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                {/* Dark Profile/Status Card */}
                <div className="bg-[#166534] rounded-[24px] p-6 text-white relative overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start relative z-10">
                    <div className="flex gap-1 flex-wrap w-6 opacity-80">
                      <div className="w-2 h-2 bg-white rounded-sm rounded-tl-md"></div>
                      <div className="w-2 h-2 bg-white rounded-sm rounded-tr-md"></div>
                      <div className="w-2 h-2 bg-white rounded-sm rounded-bl-md"></div>
                      <div className="w-2 h-2 bg-[#bef264] rounded-sm rounded-br-md"></div>
                    </div>
                    <Wifi className="text-[#bef264] opacity-80" size={20} />
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="text-xl font-bold mb-4">Administrator</h3>
                    <p className="text-[10px] text-emerald-200 font-bold uppercase tracking-widest mb-1">Status Sistem</p>
                    <div className="flex justify-between items-end">
                      <span className="text-3xl font-black tracking-tight">Aktif</span>
                      <div className="text-right">
                        <p className="text-[10px] text-emerald-200 uppercase font-bold tracking-widest mb-0.5">T.A.</p>
                        <p className="text-sm font-bold">2026/2027</p>
                      </div>
                    </div>
                  </div>
                  {/* Decorative Background */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                </div>

                {/* Stat Card 1 */}
                <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-emerald-600">
                      <Users size={14} strokeWidth={2.5} />
                    </div>
                    <MoreVertical size={16} className="text-slate-400" />
                  </div>
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold">
                      <ArrowUpRight size={10} /> 12%
                    </div>
                    <h3 className="text-3xl font-black text-slate-800 leading-none mb-1">{classes.length}</h3>
                    <p className="text-xs text-slate-400 font-medium">Total Kelas Aktif</p>
                  </div>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-emerald-600">
                      <Users size={14} strokeWidth={2.5} />
                    </div>
                    <MoreVertical size={16} className="text-slate-400" />
                  </div>
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1 bg-red-50 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold">
                      <ArrowDownRight size={10} /> 2%
                    </div>
                    <h3 className="text-3xl font-black text-slate-800 leading-none mb-1">{teachers.length}</h3>
                    <p className="text-xs text-slate-400 font-medium">Total Guru Pengajar</p>
                  </div>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-emerald-600">
                      <BookOpen size={14} strokeWidth={2.5} />
                    </div>
                    <MoreVertical size={16} className="text-slate-400" />
                  </div>
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold">
                      <ArrowUpRight size={10} /> 5%
                    </div>
                    <h3 className="text-3xl font-black text-slate-800 leading-none mb-1">{subjects.length}</h3>
                    <p className="text-xs text-slate-400 font-medium">Total Mata Pelajaran</p>
                  </div>
                </div>
              </div>

              {/* Row 2: Quick Actions & Main Chart */}
              <div className="flex flex-col lg:flex-row gap-6">

                {/* Left Mini Column (Actions + Mini progress) */}
                <div className="w-full lg:w-[280px] flex flex-col gap-6 shrink-0">

                  {/* Quick Actions */}
                  <div className="flex justify-between items-center bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm">
                    <div className="flex flex-col items-center gap-2 cursor-pointer group">
                      <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-[#bef264] group-hover:border-[#bef264] group-hover:text-[#14532d] transition-all">
                        <Plus size={20} />
                      </div>
                      <span className="text-xs font-bold text-slate-600">Tambah</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 cursor-pointer group">
                      <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-[#bef264] group-hover:border-[#bef264] group-hover:text-[#14532d] transition-all">
                        <Send size={20} />
                      </div>
                      <span className="text-xs font-bold text-slate-600">Kirim</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 cursor-pointer group">
                      <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-[#bef264] group-hover:border-[#bef264] group-hover:text-[#14532d] transition-all">
                        <Download size={20} />
                      </div>
                      <span className="text-xs font-bold text-slate-600">Unduh</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 cursor-pointer group">
                      <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-[#bef264] group-hover:border-[#bef264] group-hover:text-[#14532d] transition-all">
                        <History size={20} />
                      </div>
                      <span className="text-xs font-bold text-slate-600">Riwayat</span>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="bg-white border border-slate-100 p-6 rounded-[24px] shadow-sm flex-1">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-slate-800 text-base">Status Kapasitas</h3>
                      <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={16} /></button>
                    </div>

                    <div className="mb-6">
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-xs text-slate-500 font-medium">Penggunaan Ruangan</span>
                        <span className="text-sm font-bold text-slate-800">82.5%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-[#166534] h-full rounded-full w-[82.5%]"></div>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2 font-medium">33 dari 40 Ruangan Terpakai</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-xs text-slate-500 font-medium">Beban Mengajar</span>
                        <span className="text-sm font-bold text-slate-800">65.0%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-[#bef264] h-full rounded-full w-[65%]"></div>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2 font-medium">Rata-rata 26 Jam/Minggu</p>
                    </div>
                  </div>

                </div>

                {/* Main Chart */}
                <div className="flex-1 bg-white border border-slate-100 p-6 rounded-[24px] shadow-sm flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">Distribusi Jam Mengajar</h3>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-black text-slate-800">1,240</span>
                        <span className="text-xs text-slate-400 font-medium">Total Jam/Minggu</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <select className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold py-1.5 px-3 rounded-lg outline-none">
                        <option>Tahun Ini</option>
                        <option>Tahun Lalu</option>
                      </select>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-[#166534] rounded-[3px]"></div>
                          <span className="text-[10px] font-bold text-slate-600">Teori</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-[#bef264] rounded-[3px]"></div>
                          <span className="text-[10px] font-bold text-slate-600">Praktik</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={loadDistribution} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                        <RechartsTooltip
                          cursor={{ fill: '#f8fafc' }}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', fontSize: '12px', fontWeight: 'bold' }}
                        />
                        <Bar dataKey="total" radius={[4, 4, 4, 4]} barSize={20}>
                          {loadDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#166534' : '#bef264'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

              {/* Row 3: Bottom Table */}
              <div className="bg-white border border-slate-100 rounded-[24px] shadow-sm overflow-hidden flex-1 flex flex-col">
                <div className="flex justify-between items-center p-6 border-b border-slate-50">
                  <h3 className="font-bold text-slate-800 text-lg">Jadwal Ditambahkan Terakhir</h3>
                  <div className="flex gap-3 items-center">
                    <select className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold py-1.5 px-3 rounded-lg outline-none hidden sm:block">
                      <option>Bulan Ini</option>
                    </select>
                    <button className="text-slate-400 hover:text-slate-600"><SlidersHorizontal size={16} /></button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-[#f4fbf6]/50 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                      <tr>
                        <th className="px-6 py-4">Nama Mata Pelajaran</th>
                        <th className="px-6 py-4">Tanggal & Waktu</th>
                        <th className="px-6 py-4">Guru Pengajar</th>
                        <th className="px-6 py-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[
                        { name: 'Pemrograman Web', sub: 'Praktik Lab', date: '2026-03-01', time: '07:00 - 10:40', teacher: 'Budi Santoso', status: 'Selesai', sc: 'text-emerald-600 bg-emerald-50' },
                        { name: 'Matematika Lanjut', sub: 'Teori Reguler', date: '2026-03-02', time: '08:20 - 09:40', teacher: 'Siti Aminah', status: 'Selesai', sc: 'text-emerald-600 bg-emerald-50' },
                        { name: 'Bahasa Inggris', sub: 'Teori Reguler', date: '2026-03-03', time: '10:00 - 11:20', teacher: 'John Doe', status: 'Pending', sc: 'text-orange-600 bg-orange-50' },
                        { name: 'Pendidikan Jasmani', sub: 'Lapangan', date: '2026-03-04', time: '07:00 - 08:20', teacher: 'Ahmad Faisal', status: 'Pending', sc: 'text-orange-600 bg-orange-50' },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-800">{row.name}</div>
                            <div className="text-xs text-slate-400 font-medium">{row.sub}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-700">{row.date}</div>
                            <div className="text-xs text-slate-400 font-medium">{row.time}</div>
                          </td>
                          <td className="px-6 py-4 font-bold text-slate-600">{row.teacher}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${row.sc}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* === KANAN (RIGHT SIDEBAR / STATS) === */}
            <div className="w-full xl:w-[320px] flex flex-col gap-6 shrink-0">

              {/* Pie Chart Section */}
              <div className="bg-white border border-slate-100 p-6 rounded-[24px] shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800 text-lg">Statistik</h3>
                  <select className="text-slate-400 bg-transparent text-xs font-bold outline-none cursor-pointer">
                    <option>Bulan Ini</option>
                  </select>
                </div>

                {/* Tabs */}
                <div className="flex text-xs font-bold mb-6 border-b border-slate-100">
                  <button className="flex-1 pb-3 text-slate-400 hover:text-slate-600 transition-colors">Teori (28)</button>
                  <button className="flex-1 pb-3 text-emerald-600 border-b-2 border-emerald-600">Praktik (8)</button>
                </div>

                <div className="h-[200px] w-full relative mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={subjectComposition}
                        cx="50%" cy="50%"
                        innerRadius={65} outerRadius={85}
                        paddingAngle={2} dataKey="value" stroke="none"
                      >
                        {subjectComposition.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#166534' : '#bef264'} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', fontSize: '12px', fontWeight: 'bold' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none mt-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Total Mapel</span>
                    <span className="text-2xl font-black text-slate-800">{subjects.length}</span>
                  </div>
                </div>

                {/* Legend List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-3">
                      <span className="bg-[#166534] text-white px-2 py-1 rounded-md text-[10px] w-10 text-center">78%</span>
                      <span className="text-slate-600">Teori Reguler</span>
                    </div>
                    <span className="text-slate-800">28</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-3">
                      <span className="bg-[#bef264] text-[#14532d] px-2 py-1 rounded-md text-[10px] w-10 text-center">22%</span>
                      <span className="text-slate-600">Praktik / Blok</span>
                    </div>
                    <span className="text-slate-800">8</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white border border-slate-100 p-6 rounded-[24px] shadow-sm flex-1">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800 text-lg">Aktivitas Terkini</h3>
                  <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={16} /></button>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Hari Ini</div>
                    <div className="space-y-5">
                      {[
                        { name: 'Jamie Smith', act: 'mengubah jadwal kelas X', time: '16:05', initial: 'JS', color: 'bg-orange-100 text-orange-700' },
                        { name: 'Alex Johnson', act: 'masuk ke sistem', time: '13:05', initial: 'AJ', color: 'bg-emerald-100 text-emerald-700' },
                        { name: 'Morgan Lee', act: 'menambahkan guru baru', time: '02:05', initial: 'ML', color: 'bg-blue-100 text-blue-700' }
                      ].map((log, i) => (
                        <div key={i} className="flex gap-3 items-start">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${log.color}`}>
                            {log.initial}
                          </div>
                          <div>
                            <p className="text-xs text-slate-800 font-bold leading-relaxed mb-0.5">
                              {log.name} <span className="text-slate-500 font-medium">{log.act}</span>
                            </p>
                            <p className="text-[10px] text-slate-400 font-medium">{log.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 mt-6">Kemarin</div>
                    <div className="space-y-5">
                      {[
                        { name: 'Taylor Green', act: 'mereview jadwal bentrok', time: '21:05', initial: 'TG', color: 'bg-purple-100 text-purple-700' },
                        { name: 'Wilson Baptista', act: 'menghapus data ruangan lama', time: '09:05', initial: 'WB', color: 'bg-pink-100 text-pink-700' }
                      ].map((log, i) => (
                        <div key={i} className="flex gap-3 items-start">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${log.color}`}>
                            {log.initial}
                          </div>
                          <div>
                            <p className="text-xs text-slate-800 font-bold leading-relaxed mb-0.5">
                              {log.name} <span className="text-slate-500 font-medium">{log.act}</span>
                            </p>
                            <p className="text-[10px] text-slate-400 font-medium">{log.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}