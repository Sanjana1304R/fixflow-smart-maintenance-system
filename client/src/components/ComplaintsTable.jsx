const STATUS_LABELS = {
  open: 'Open',
  'in-progress': 'In Progress',
  resolved: 'Resolved',
}

function formatDate(value) {
  if (!value) return '—'
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function ComplaintsTable({
  heading,
  complaints = [],
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusFilterChange,
  editButtonLabel = 'Edit',
  deleteButtonLabel = 'Delete',
  hasActions = false,
  onEdit,
  onDelete,
}) {
  const term = searchTerm.trim().toLowerCase()

  const filteredComplaints = complaints.filter((c) => {
    const matchesSearch =
      !term ||
      c.title.toLowerCase().includes(term) ||
      c.category.toLowerCase().includes(term) ||
      c.location.toLowerCase().includes(term)
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="table-section">
      {heading && <h2 className="table-heading">{heading}</h2>}

      <div className="table-filters">
        <div className="search-box">
          <input
            type="search"
            placeholder="Search by title, category, or location..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
            aria-label="Search complaints"
          />
        </div>
        <div className="filter-box">
          <label htmlFor="status-filter" className="filter-label">
            Status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Complaint Title</th>
              <th>Category</th>
              <th>Location</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Date</th>
              {hasActions && <th className="actions-col">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.length === 0 ? (
              <tr>
                <td colSpan={hasActions ? 7 : 6} className="no-data">
                  No complaints match your search.
                </td>
              </tr>
            ) : (
              filteredComplaints.map((c) => (
                <tr key={c.id}>
                  <td className="title-cell">{c.title}</td>
                  <td>{c.category}</td>
                  <td>{c.location}</td>
                  <td className={`priority-${c.priority.toLowerCase()}`}>
                    {c.priority}
                  </td>
                  <td>
                    <span className={`status-badge status-${c.status}`}>
                      {STATUS_LABELS[c.status] ?? c.status}
                    </span>
                  </td>
                  <td>{formatDate(c.date)}</td>
                  {hasActions && (
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="btn-secondary table-action-btn"
                        onClick={() => onEdit && onEdit(c)}
                      >
                        {editButtonLabel}
                      </button>
                      <button
                        type="button"
                        className="btn-secondary table-action-btn danger"
                        onClick={() => onDelete && onDelete(c)}
                      >
                        {deleteButtonLabel}
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="results-count">
        Showing {filteredComplaints.length} of {complaints.length} complaints
      </p>
    </div>
  )
}
