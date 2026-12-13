import './App.css'
import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import DashboardView from './components/DashboardView'
import ComplaintsTable from './components/ComplaintsTable'
import ComplaintForm from './components/ComplaintForm'

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(
  /\/+$/,
  '',
)

// The backend returns MongoDB documents (_id, createdAt, priority derived
// from urgency); the existing components expect id, date, and a priority
// of High | Medium | Low. Normalize once here, at the fetch boundary, so
// DashboardView, ComplaintsTable, and ComplaintForm need no changes to
// the shapes they already render.
function normalizePriority(value) {
  if (!value) return 'Low'
  const normalized = String(value).trim().toLowerCase()
  if (normalized === 'high') return 'High'
  if (normalized === 'medium') return 'Medium'
  if (normalized === 'low') return 'Low'
  return String(value).trim()
}

function normalizeComplaint(record) {
  if (!record) return record
  return {
    ...record,
    id: record.id ?? record._id,
    date: record.date ?? record.createdAt,
    priority: normalizePriority(record.priority ?? record.urgency),
    status: record.status ? String(record.status).trim().toLowerCase() : 'open',
  }
}

async function parseJson(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [complaints, setComplaints] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [allSearchTerm, setAllSearchTerm] = useState('')
  const [allStatusFilter, setAllStatusFilter] = useState('all')
  const [editComplaint, setEditComplaint] = useState(null)
  const [deleteComplaint, setDeleteComplaint] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  useEffect(() => {
    let isCancelled = false

    async function loadComplaints() {
      setIsLoading(true)
      setError('')

      let response
      try {
        response = await fetch(`${API_BASE}/api/complaints`)
      } catch {
        if (!isCancelled) {
          setError(
            `Could not connect to the backend at ${API_BASE}. ` +
              'Make sure the server is running, then refresh the page.',
          )
          setIsLoading(false)
        }
        return
      }

      const result = await parseJson(response)

      if (!response.ok) {
        if (!isCancelled) {
          setError(
            result?.message ||
              `Failed to load complaints (HTTP ${response.status}). Please try again.`,
          )
          setIsLoading(false)
        }
        return
      }

      const records = Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result)
          ? result
          : []

      if (!isCancelled) {
        setComplaints(records.map(normalizeComplaint))
        setIsLoading(false)
      }
    }

    loadComplaints()

    return () => {
      isCancelled = true
    }
  }, [])

  const handleAddComplaint = async (payload) => {
    // Accept both the form's current shape (priority only) and the plain
    // API payload (urgency + priority) so the POST always satisfies the
    // backend, which requires urgency and derives priority from it.
    const requestBody = {
      title: payload?.title?.trim(),
      description: payload?.description?.trim(),
      category: payload?.category,
      location: payload?.location?.trim(),
      impact: payload?.impact,
      urgency: payload?.urgency ?? payload?.priority,
      priority: payload?.priority ?? payload?.urgency,
    }

    let response
    try {
      response = await fetch(`${API_BASE}/api/complaints`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      })
    } catch {
      throw new Error(
        `Could not connect to the backend at ${API_BASE}. ` +
          'Make sure the server is running, then try again.',
      )
    }

    const result = await parseJson(response)

    if (!response.ok) {
      throw new Error(
        result?.message ||
          `Failed to submit complaint (HTTP ${response.status}). Please try again.`,
      )
    }

    const createdComplaint = normalizeComplaint(result?.data ?? result)
    setComplaints((prev) => [createdComplaint, ...prev])
    setActiveView('all-complaints')
    return createdComplaint
  }

  const handleEdit = (complaint) => {
    setError('')
    setEditComplaint(complaint)
    setActiveView('edit')
  }

  const handleCancelEdit = () => {
    setEditComplaint(null)
    setActiveView('all-complaints')
  }

  const handleSubmitEdit = async (payload) => {
    if (!editComplaint) return

    let response
    try {
      response = await fetch(`${API_BASE}/api/complaints/${editComplaint.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      throw new Error(
        `Could not connect to the backend at ${API_BASE}. ` +
          'Make sure the server is running, then try again.',
      )
    }

    const result = await parseJson(response)

    if (!response.ok) {
      throw new Error(
        result?.message ||
          `Failed to update complaint (HTTP ${response.status}). Please try again.`,
      )
    }

    // Merge with the existing complaint first so fields omitted by a
    // partial PUT response are preserved; force the correct id.
    const updated = normalizeComplaint({
      ...editComplaint,
      ...(result?.data ?? result),
      id: editComplaint.id,
    })
    setComplaints((prev) =>
      prev.map((c) => (c.id === editComplaint.id ? updated : c)),
    )
    setEditComplaint(null)
    setError('')
    setActiveView('all-complaints')
    return updated
  }

  const handleDelete = (complaint) => {
    setDeleteComplaint(complaint)
    setDeleteError('')
    setActiveView('confirm-delete')
  }

  const handleCancelDelete = () => {
    setDeleteComplaint(null)
    setDeleteError('')
    setActiveView('all-complaints')
  }

  const handleDeleteConfirm = async () => {
    if (!deleteComplaint || isDeleting) return
    setIsDeleting(true)
    setDeleteError('')

    try {
      const response = await fetch(`${API_BASE}/api/complaints/${deleteComplaint.id}`, {
        method: 'DELETE',
      })
      const result = await parseJson(response)

      if (!response.ok) {
        throw new Error(
          result?.message ||
            `Failed to delete complaint (HTTP ${response.status}). Please try again.`,
        )
      }

      setComplaints((prev) => prev.filter((c) => c.id !== deleteComplaint.id))
      setDeleteComplaint(null)
      setActiveView('all-complaints')
    } catch (err) {
      setDeleteError(
        err?.message ||
          `Could not connect to the backend at ${API_BASE}. ` +
            'Make sure the server is running, then try again.',
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="app-container">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      <main className="content">
        {isLoading ? (
          <div className="sample-notice" role="status">
            Loading complaints...
          </div>
        ) : (
          <>
            {error && (
              <div className="error-notice" role="alert">
                {error}
              </div>
            )}

            {activeView === 'dashboard' && (
              <DashboardView complaints={complaints} />
            )}

            {activeView === 'all-complaints' && (
              <section>
                <div className="page-header">
                  <h1>All Complaints</h1>
                  <p>Browse, search and filter every reported maintenance issue.</p>
                </div>
                <ComplaintsTable
                  heading="All Complaints"
                  complaints={complaints}
                  searchTerm={allSearchTerm}
                  statusFilter={allStatusFilter}
                  onSearchChange={setAllSearchTerm}
                  onStatusFilterChange={setAllStatusFilter}
                  hasActions={true}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </section>
            )}

            {activeView === 'edit' && (
              <ComplaintForm
                onSubmit={handleSubmitEdit}
                onCancel={handleCancelEdit}
                complaint={editComplaint}
                mode="edit"
                heading="Edit Complaint"
                submitLabel="Update Complaint"
              />
            )}

            {activeView === 'confirm-delete' && (
              <section>
                <div className="page-header">
                  <h1>Delete Complaint</h1>
                  <p>
                    Are you sure you want to delete{' '}
                    <strong>{deleteComplaint?.title ?? 'this complaint'}</strong>?
                  </p>
                </div>

                {deleteError && (
                  <div className="error-notice" role="alert">
                    {deleteError}
                  </div>
                )}

                <div className="form-card">
                  <p>This will permanently remove the complaint from the database.</p>
                  <div className="form-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleCancelDelete}
                      disabled={isDeleting}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={handleDeleteConfirm}
                      disabled={isDeleting}
                    >
                      {isDeleting ? 'Deleting...' : 'Delete Complaint'}
                    </button>
                  </div>
                </div>
              </section>
            )}

            {activeView === 'report' && (
              <ComplaintForm
                onSubmit={handleAddComplaint}
                onCancel={() => setActiveView('dashboard')}
                mode="create"
                heading="Report Complaint"
                submitLabel="Submit Complaint"
              />
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App
