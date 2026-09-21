import React, { useState } from 'react'

const usersignup = ({ onSubmit }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.email || !form.password) {
      return setError('Fill in all fields.')
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError('Enter a valid email address.')
    }
    if (form.password.length < 8) {
      return setError('Password must be at least 8 characters.')
    }

    try {
      if (onSubmit) await onSubmit(form)
      setDone(true)
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again.')
    }
  }

  if (done) return <p>Account created. Welcome, {form.name}!</p>

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Sign up</h2>

      <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} style={styles.input} />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} style={styles.input} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} style={styles.input} />

      {error && <p style={{ color: 'crimson', margin: 0 }}>{error}</p>}

      <button type="submit" style={styles.button}>Create account</button>
    </form>
  )
}

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320, margin: '40px auto', fontFamily: 'sans-serif' },
  input: { padding: 10, fontSize: 16, border: '1px solid #ccc', borderRadius: 6 },
  button: { padding: 10, fontSize: 16, border: 0, borderRadius: 6, background: '#2b50e6', color: '#fff', cursor: 'pointer' },
}

export default usersignup