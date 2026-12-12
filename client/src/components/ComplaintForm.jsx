import { useState } from 'react'

const INITIAL_FORM = {
  title: '',
  description: '',
  category: '',
  location: '',
  impact: '',
  urgency: '',
}

export default function ComplaintForm({ onSubmit, onCancel }) {
  const [formState, setFormState] = useState(INITIAL_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const updateField = (field) => (event) =>
    setFormState((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const payload = {
      title: formState.title.trim(),
      description: formState.description.trim(),
      category: formState.category,
      location: formState.location.trim(),
      impact: formState.impact,
      urgency: formState.urgency,
      priority: formState.urgency,
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      if (onSubmit) await onSubmit(payload)
      setFormState(INITIAL_FORM)
    } catch (error) {
      setSubmitError(
        error?.message ||
          'Failed to submit complaint. Please check the connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Report Complaint</h1>
        <p>Tell the maintenance team about an issue on campus.</p>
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
            {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </div>
      </form>
    </section>
  )
}
