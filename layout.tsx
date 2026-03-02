import "./dashboard.css"
import { auth, signOut } from "@/auth"
import Link from "next/link"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    return (
        <div className="dashboard-layout">
            <aside className="sidebar glass-panel">
                <div className="sidebar-header">
                    <Link href="/" className="logo">
                        <span className="gradient-text">AI Cook</span>
                    </Link>
                </div>

                <div className="user-profile">
                    <div className="avatar">
                        {session?.user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="user-info">
                        <div className="user-name">{session?.user?.name || "Chef"}</div>
                        <div className={`user-tier tier-${session?.user?.tier?.toLowerCase()}`}>
                            {session?.user?.tier} TIER
                        </div>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <Link href="/dashboard" className="nav-item">Overview</Link>
                    <Link href="/generate" className="nav-item">Generate Recipe</Link>
                    <Link href="/dashboard/favorites" className="nav-item">Favorites</Link>
                    <Link href="/dashboard/preferences" className="nav-item">Preferences</Link>
                    {session?.user?.tier === 'FREE' && (
                        <Link href="/premium" className="nav-item premium-upsell">Upgrade to Premium</Link>
                    )}
                </nav>

                <div className="sidebar-footer">
                    <form action={async () => {
                        "use server"
                        await signOut({ redirectTo: "/" })
                    }}>
                        <button className="btn-secondary w-full" type="submit">Sign Out</button>
                    </form>
                </div>
            </aside>

            <main className="dashboard-content">
                {children}
            </main>
        </div>
    )
}
