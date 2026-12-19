function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
}) {
  const sharedProps = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    'aria-invalid': Boolean(error),
    className:
      'w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200',
  }

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          {...sharedProps}
          rows="4"
          className={`${sharedProps.className} resize-y`}
        />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  )
}

export default Field
