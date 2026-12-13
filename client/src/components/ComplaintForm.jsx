import { useState } from 'react'

const INITIAL_FORM = {
  title: '',
  description: '',
  category: '',
  location: '',
  impact: '',
  urgency: '',
}

export default function ComplaintForm({
  onSubmit,
  onCancel,
  complaint,
  mode = 'create',
  heading,
  submitLabel,
}) {
  const isEditMode = mode === 'edit' && !!complaint

  const [formState, setFormState] = useState(() => {
    if (isEditMode) {
      return {
        title: complaint?.title ?? '',
        description: complaint?.description ?? '',
        category: complaint?.category ?? '',
        location: complaint?.location ?? '',
        impact: complaint?.impact ?? '',
        urgency: complaint?.urgency ?? complaint?.priority ?? '',
        status: complaint?.status ?? 'open',
      }
    }
    return INITIAL_FORM
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const updateField = (field) => (event) =>
    setFormState((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    setSubmitError('')

    const title = formState.title.trim()
    const description = formState.description.trim()
    const location = formState.location.trim()

    if (title.length < 3) {
      setSubmitError('Complaint title must be at least 3 characters.')
      return
    }

    if (!/\p{L}/u.test(title)) {
      setSubmitError('Complaint title must contain letters.')
      return
    }

    if (description.length < 10) {
      setSubmitError('Description must be at least 10 characters.')
      return
    }

    if (!/\p{L}/u.test(description)) {
      setSubmitError('Description must contain letters.')
      return
    }

    if (location.length < 3) {
      setSubmitError('Location must be at least 3 characters.')
      return
    }

    if (!/\p{L}/u.test(location)) {
      setSubmitError('Location must contain letters.')
      return
    }

    const payload = {
      title,
      description,
      category: formState.category,
      location,
      impact: formState.impact,
      urgency: formState.urgency,
      priority: formState.urgency,
    }

    if (isEditMode && formState.status) {
      payload.status = formState.status
    }

    setIsSubmitting(true)

    try {
      if (onSubmit) await onSubmit(payload)
      if (!isEditMode) setFormState(INITIAL_FORM)
    } catch (error) {
      setSubmitError(
        error?.message ||
          'Failed to save complaint. Please check the connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <section>
      <div className="page-header">
        <h1>{heading || (isEditMode ? 'Edit Complaint' : 'Report Complaint')}</h1>
        <p>
          {isEditMode
            ? 'Update the complaint details below.'
            : 'Tell the maintenance team about an issue on campus.'}
        </p>
      </div>

      {submitError && (
        <div className="error-notice" role="alert">
          {submitError}
        </div>
      )}

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group full">
            <label htmlFor="complaint-title">Complaint Title</label>
            <input
              type="text"
              id="complaint-title"
              placeholder="Example: Broken classroom fan"
              value={formState.title}
              onChange={updateField('title')}
              required
            />
          </div>

          <div className="form-group full">
            <label htmlFor="complaint-description">Description</label>
            <textarea
              id="complaint-description"
              placeholder="Describe the issue..."
              value={formState.description}
              onChange={updateField('description')}
              rows={4}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="complaint-category">Category</label>
            <select
              id="complaint-category"
              value={formState.category}
              onChange={updateField('category')}
              required
            >
              <option value="" disabled>
                Select category
              </option>
              <option value="Electrical">Electrical</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Furniture">Furniture</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="complaint-location">Location</label>
            <input
              type="text"
              id="complaint-location"
              placeholder="Example: Block A, Room 204"
              value={formState.location}
              onChange={updateField('location')}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="complaint-impact">Impact</label>
            <select
              id="complaint-impact"
              value={formState.impact}
              onChange={updateField('impact')}
              required
            >
              <option value="" disabled>
                Select impact
              </option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="complaint-urgency">Urgency</label>
            <select
              id="complaint-urgency"
              value={formState.urgency}
              onChange={updateField('urgency')}
              required
            >
              <option value="" disabled>
                Select urgency
              </option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {isEditMode && (
            <div className="form-group">
              <label htmlFor="complaint-status">Status</label>
              <select
                id="complaint-status"
                value={formState.status ?? 'open'}
                onChange={updateField('status')}
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Saving...'
              : submitLabel || (isEditMode ? 'Update Complaint' : 'Submit Complaint')}
          </button>
        </div>
      </form>
    </section>
  )
}
