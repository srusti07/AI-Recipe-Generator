import "./admin.css"
import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import Link from 'next/link'
import { redirect } from "next/navigation"

export default async function AdminPanel() {
  const session = await auth()

  if (session?.user?.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  })

  const recipesCount = await prisma.recipe.count()
  const premiumCount = await prisma.user.count({ where: { tier: 'PREMIUM' } })

  return (
    <div className="admin-container">
      <div className="bg-blur blur-red"></div>

      <nav className="navbar glass-panel">
        <Link href="/dashboard" className="back-link">← Back</Link>
        <div className="logo">AI Cook <span className="admin-badge">Admin</span></div>
      </nav>

      <main className="admin-layout">
        <div className="admin-header">
          <h1>System Overview</h1>
        </div>

        <section className="dashboard-grid animate-fade-in">
          <div className="glass-panel stats-card">
            <h3>Total Users</h3>
            <div className="stat-value">{users.length}</div>
          </div>
          <div className="glass-panel stats-card">
            <h3>Premium Subscribers</h3>
            <div className="stat-value">{premiumCount}</div>
          </div>
          <div className="glass-panel stats-card">
            <h3>Recipes Generated</h3>
            <div className="stat-value">{recipesCount}</div>
          </div>
        </section>

        <section className="user-management animate-fade-in animate-delay-1">
          <h2>User Management</h2>
          <div className="glass-panel table-container">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Tier</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td><code>{user.id.slice(0, 8)}...</code></td>
                    <td>{user.email}</td>
                    <td><span className={`badge role-${user.role.toLowerCase()}`}>{user.role}</span></td>
                    <td><span className={`badge tier-${user.tier.toLowerCase()}`}>{user.tier}</span></td>
                    <td>{user.createdAt.toLocaleDateString()}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty-table">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}
