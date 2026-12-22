
import {
    Activity,
    Users,
    HeartPulse,
    GitBranch,
    Clock,
    ArrowUpRight,
    ArrowRight,
    CalendarDays,
    ClipboardList,
    CheckCircle2,
    AlertCircle,
    Building2,
} from "lucide-react";

const stats = [
    {
        title: "Total Recipients",
        value: "128",
        change: "+12 this month",
        icon: Users,
        iconBg: "bg-blue-50",
        iconColor: "text-blue-600",
    },
    {
        title: "Living Donor Pairs",
        value: "46",
        change: "+5 this month",
        icon: HeartPulse,
        iconBg: "bg-rose-50",
        iconColor: "text-rose-600",
    },
    {
        title: "Active Matches",
        value: "08",
        change: "3 awaiting review",
        icon: GitBranch,
        iconBg: "bg-violet-50",
        iconColor: "text-violet-600",
    },
    {
        title: "Pending Actions",
        value: "12",
        change: "Requires attention",
        icon: Clock,
        iconBg: "bg-amber-50",
        iconColor: "text-amber-600",
    },
];

const activities = [
    {
        title: "New recipient registered",
        description: "Recipient ID: REC-2026-0148",
        time: "10 minutes ago",
        icon: Users,
        color: "bg-blue-50 text-blue-600",
    },
    {
        title: "Donor pair assessment updated",
        description: "Pair ID: PAIR-2026-0032",
        time: "1 hour ago",
        icon: HeartPulse,
        color: "bg-rose-50 text-rose-600",
    },
    {
        title: "Matching cycle requires review",
        description: "Exchange Cycle: EXC-2026-0012",
        time: "3 hours ago",
        icon: GitBranch,
        color: "bg-violet-50 text-violet-600",
    },
    {
        title: "Staff invitation accepted",
        description: "surgeon@cityhospital.demo",
        time: "Yesterday",
        icon: CheckCircle2,
        color: "bg-emerald-50 text-emerald-600",
    },
];

const pendingTasks = [
    {
        title: "Review recipient clinical information",
        subtitle: "REC-2026-0142",
        priority: "High",
        color: "bg-rose-50 text-rose-700",
    },
    {
        title: "Complete donor pair documentation",
        subtitle: "PAIR-2026-0028",
        priority: "Medium",
        color: "bg-amber-50 text-amber-700",
    },
    {
        title: "Review proposed exchange cycle",
        subtitle: "EXC-2026-0010",
        priority: "High",
        color: "bg-rose-50 text-rose-700",
    },
];

const upcomingEvents = [
    {
        day: "18",
        month: "DEC",
        title: "Clinical Review Meeting",
        time: "10:00 AM",
    },
    {
        day: "20",
        month: "DEC",
        title: "Donor Pair Assessment",
        time: "02:30 PM",
    },
    {
        day: "23",
        month: "DEC",
        title: "Exchange Cycle Review",
        time: "11:00 AM",
    },
];

const CoordinatorDashboard = () => {
    return (
        <div className="min-h-screen bg-slate-50 p-5 sm:p-7 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-7">

                {/* Welcome section */}
                <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-medium text-indigo-600">
                            Coordinator Workspace
                        </p>
                        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Dashboard Overview
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Welcome back! Here's what's happening at your hospital.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
                        <CalendarDays size={17} className="text-indigo-600" />
                        <span>December 17, 2026</span>
                    </div>
                </section>

                {/* Hospital information */}
                <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-700 p-6 text-white shadow-sm">
                    <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <div className="flex items-center gap-2 text-indigo-100">
                                <Building2 size={18} />
                                <span className="text-sm font-medium">
                                    Assigned Hospital
                                </span>
                            </div>
                            <h2 className="mt-2 text-xl font-bold">
                                City General Hospital
                            </h2>
                            <p className="mt-1 text-sm text-indigo-100">
                                Hospital Code: HSP-000124
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                            <p className="text-xs text-indigo-100">Hospital Status</p>
                            <div className="mt-1 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                                <span className="text-sm font-semibold">Active</span>
                            </div>
                        </div>
                    </div>

                    <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
                    <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full border-[35px] border-white/5" />
                </section>

                {/* Statistics */}
                <section>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-slate-900">
                            Hospital Statistics
                        </h2>
                        <span className="text-xs text-slate-400">
                            Sample data
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.title}
                                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                                            <Icon size={21} className={stat.iconColor} />
                                        </div>
                                        <ArrowUpRight size={18} className="text-slate-300" />
                                    </div>

                                    <p className="mt-5 text-sm font-medium text-slate-500">
                                        {stat.title}
                                    </p>
                                    <h3 className="mt-1 text-3xl font-bold text-slate-900">
                                        {stat.value}
                                    </h3>
                                    <p className="mt-2 text-xs text-slate-500">
                                        {stat.change}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Main content */}
                <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                    {/* Recent activities */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold text-slate-900">
                                    Recent Activities
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    Latest updates from your hospital
                                </p>
                            </div>
                            <Activity size={20} className="text-indigo-500" />
                        </div>

                        <div className="mt-5 divide-y divide-slate-100">
                            {activities.map((activity) => {
                                const Icon = activity.icon;

                                return (
                                    <div
                                        key={activity.title}
                                        className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                                    >
                                        <div className={`rounded-xl p-2.5 ${activity.color}`}>
                                            <Icon size={18} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-slate-800">
                                                {activity.title}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-500">
                                                {activity.description}
                                            </p>
                                        </div>

                                        <span className="whitespace-nowrap text-xs text-slate-400">
                                            {activity.time}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Pending tasks */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2">
                            <ClipboardList size={19} className="text-indigo-600" />
                            <h2 className="font-semibold text-slate-900">
                                Pending Actions
                            </h2>
                        </div>

                        <p className="mt-1 text-xs text-slate-500">
                            Items that need your attention
                        </p>

                        <div className="mt-5 space-y-4">
                            {pendingTasks.map((task) => (
                                <div
                                    key={task.subtitle}
                                    className="rounded-xl border border-slate-100 p-3"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <p className="text-sm font-medium text-slate-800">
                                            {task.title}
                                        </p>
                                        <AlertCircle
                                            size={17}
                                            className="shrink-0 text-amber-500"
                                        />
                                    </div>

                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-xs text-slate-400">
                                            {task.subtitle}
                                        </span>
                                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${task.color}`}>
                                            {task.priority}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-100 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
                        >
                            View all actions
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </section>

                {/* Upcoming events */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-slate-900">
                                Upcoming Activities
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Scheduled hospital activities
                            </p>
                        </div>
                        <CalendarDays size={20} className="text-indigo-500" />
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                        {upcomingEvents.map((event) => (
                            <div
                                key={event.title}
                                className="flex items-center gap-4 rounded-xl border border-slate-100 p-4"
                            >
                                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                                    <span className="text-xl font-bold leading-none">
                                        {event.day}
                                    </span>
                                    <span className="mt-1 text-[10px] font-semibold">
                                        {event.month}
                                    </span>
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                        {event.title}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {event.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <p className="text-center text-xs text-slate-400">
                    OrganWeave · Coordinator Workspace · Dashboard uses sample data
                </p>
            </div>
        </div>
    );
};

export default CoordinatorDashboard;
