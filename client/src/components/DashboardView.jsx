import { useState } from 'react'
import ComplaintsTable from './ComplaintsTable'

export default function DashboardView({ complaints = [] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const total = complaints.length
  const open = complaints.filter((c) => c.status === 'open').length
  const inProgress = complaints.filter((c) => c.status === 'in-progress').length
  const resolved = complaints.filter((c) => c.status === 'resolved').length

  // Show the most recently reported complaints first.
  const recentComplaints = [...complaints].sort((a, b) =>
    String(b.date).localeCompare(String(a.date)),
  )

  return (
    <>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of maintenance complaints across the campus.</p>
      </div>

      <div className="sample-notice" role="note">
        Showing sample data — connect the backend to see live complaints.
      </div>

      <section className="summary-cards" aria-label="Complaint summary">
        <div className="summary-card">
          <h3>Total Complaints</h3>
          <p>{total}</p>
        </div>
        <div className="summary-card">
          <h3>Open</h3>
          <p>{open}</p>
        </div>
        <div className="summary-card">
          <h3>In Progress</h3>
          <p>{inProgress}</p>
        </div>
        <div className="summary-card">
          <h3>Resolved</h3>
          <p>{resolved}</p>
        </div>
      </section>

      <section aria-label="Recent complaints">
        <ComplaintsTable
          heading="Recent Complaints"
          complaints={recentComplaints}
          searchTerm={searchTerm}
          statusFilter={statusFilter}
          onSearchChange={setSearchTerm}
          onStatusFilterChange={setStatusFilter}
        />
      </section>
    </>
  )
}
