
const AdminOverview = () => {
    return (
        <div className="mx-auto max-w-7xl space-y-6">

            {/* Page Heading */}
            <div>
                <div className="mb-2 text-xs text-slate-500">
                    Workspace
                    <span className="mx-2">›</span>
                    <span className="font-medium text-teal-700">
                        Overview
                    </span>
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                    System Administrator Overview
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Welcome to the OrganWeave administration portal.
                    Manage hospitals and oversee the platform from here.
                </p>
            </div>

            {/* Welcome Section */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                <div className="max-w-2xl">
                    <span className="text-sm font-semibold text-teal-700">
                        ORGANWEAVE ADMINISTRATION
                    </span>

                    <h2 className="mt-3 text-2xl font-bold text-slate-800">
                        Welcome to OrganWeave
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        Your central workspace for managing participating
                        hospitals, institutional users, invitations and
                        administrative access across the OrganWeave network.
                    </p>
                </div>

            </div>

            {/* Quick Access */}
            <div>
                <h2 className="mb-4 text-lg font-semibold text-slate-800">
                    Quick Access
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h3 className="font-semibold text-slate-800">
                            Hospital Management
                        </h3>

                        <p className="mt-2 text-sm leading-5 text-slate-500">
                            Register and manage participating hospitals.
                        </p>

                        <a
                            href="/admin/hospitals"
                            className="mt-5 inline-flex items-center text-sm font-semibold text-teal-700 hover:text-teal-800"
                        >
                            Open Hospital Management →
                        </a>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h3 className="font-semibold text-slate-800">
                            User Management
                        </h3>

                        <p className="mt-2 text-sm leading-5 text-slate-500">
                            Manage institutional user accounts and access.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h3 className="font-semibold text-slate-800">
                            Invitations
                        </h3>

                        <p className="mt-2 text-sm leading-5 text-slate-500">
                            Manage invitations for institutional users.
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default AdminOverview;
