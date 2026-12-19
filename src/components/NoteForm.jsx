import { useEffect, useRef, useState } from 'react'
import Field from './Field'

const INITIAL_VALUES = {
  title: '',
  body: '',
  pinned: false,
  category: 'personal',
}

const validate = (values) => {
  const errors = {}
  const title = values.title.trim()
  const body = values.body.trim()

  if (!title) {
    errors.title = 'Title is required'
  } else if (title.length < 3) {
    errors.title = 'Title must be at least 3 characters'
  }

  if (!body) {
    errors.body = 'Body is required'
  }

  return errors
}

function NoteForm({ onSubmit, initialValues = INITIAL_VALUES }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSaving, setIsSaving] = useState(false)
  const submittingRef = useRef(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues(initialValues)
    setErrors({})
  }, [initialValues])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setValues((currentValues) => ({
      ...currentValues,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (submittingRef.current) {
      return
    }

    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      submittingRef.current = true
      setIsSaving(true)

      try {
        await onSubmit(values)
        setValues(initialValues)
        setErrors({})
      } catch (error) {
        console.error('Unable to save note:', error)
      } finally {
        submittingRef.current = false
        setIsSaving(false)
      }
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="space-y-5">
        <Field
          label="Title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          placeholder="Enter a note title"
          error={errors.title}
        />

        <Field
          label="Body"
          name="body"
          type="textarea"
          value={values.body}
          onChange={handleChange}
          placeholder="Write your note..."
          error={errors.body}
        />

        <div>
          <label
            htmlFor="category"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="ideas">Ideas</option>
          </select>
        </div>

        <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <input
            name="pinned"
            type="checkbox"
            checked={values.pinned}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          Pinned
        </label>

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? 'Saving...' : 'Save Note'}
        </button>
      </div>
    </form>
  )
}

export default NoteForm
