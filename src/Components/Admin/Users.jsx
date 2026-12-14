import { useNavigate } from 'react-router-dom'
import './Users.css'
import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const getAge = (dateOfBirth) => {
  if (!dateOfBirth) return '—'

  const [year, month, day] = dateOfBirth.split('-').map(Number)
  const birthDate = new Date(year, month - 1, day)
  const today = new Date()
  const isValidDate =
    birthDate.getFullYear() === year &&
    birthDate.getMonth() === month - 1 &&
    birthDate.getDate() === day

  if (!isValidDate || birthDate > today) return '—'

  let age = today.getFullYear() - year
  if (
    today.getMonth() < month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() < day)
  ) {
    age -= 1
  }

  return age
}

const Users = () => {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [visiblePasswords, setVisiblePasswords] = useState(() => new Set())
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchUsers = useCallback(async () => {
    setIsLoading(true)
    setError('')
    try {
      const response = await axios.get('http://localhost:4000/users')
      setUsers(response.data.map((user) => ({
        id: user.id,
        firstname: user.firstname,
        surname: user.surname,
        contact: user.contact,
        email: user.email,
        password: user.password,
        dateofbirth: user.dateofbirth,
        place: user.place,
      })))
      setVisiblePasswords(new Set())
    } catch {
      setError('Could not load users. Check that the user service is running and try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleDelete = async (user, closeToast) => {
    closeToast()
    try {
      await axios.delete(`http://localhost:4000/users/${user.id}`)
      setUsers((currentUsers) => currentUsers.filter((currentUser) => currentUser.id !== user.id))
      toast.success('User deleted')
    } catch {
      toast.error('Could not delete user. Please try again.')
    }
  }

  const confirmDelete = (user) => {
    toast(
      ({ closeToast }) => (
        <div className="users-delete-confirm" role="alertdialog" aria-label="Confirm user deletion">
          <p>Delete {user.firstname || 'this user'}?</p>
          <div>
            <button type="button" onClick={() => handleDelete(user, closeToast)}>
              Delete
            </button>
            <button type="button" onClick={closeToast}>
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
        closeButton: false,
        draggable: false,
      },
    )
  }

  return (
    <main className="users">
      <div className="users-shell">
        <section className="users-hero">
          <div className="users-hero-copy">
            <span className="users-eyebrow">HAPPYMART / ADMIN</span>
            <h1>Good things happen when people come together.</h1>
            <p>
              Keep your customer details organized and make every relationship
              feel a little more personal.
            </p>
            <button
              className="users-primary-button"
              onClick={() => navigate('/adminportal/addusers')}
            >
              <span aria-hidden="true">+</span>
              Add a user
            </button>
          </div>

          <div className="users-hero-art" aria-hidden="true">
            <div className="users-orbit users-orbit-one" />
            <div className="users-orbit users-orbit-two" />
            <div className="users-art-card">
              <div className="users-art-icon">
                <span />
                <span />
                <span />
              </div>
              <strong>People first</strong>
              <small>Your community starts here</small>
            </div>
            <span className="users-art-dot users-art-dot-one" />
            <span className="users-art-dot users-art-dot-two" />
          </div>
        </section>

        <section className="users-directory">
          <div className="users-directory-heading">
            <div>
              <span className="users-eyebrow">YOUR WORKSPACE</span>
              <h2>User directory</h2>
            </div>
            <span className="users-status">
              <span />
              {users.length} {users.length === 1 ? 'user' : 'users'}
            </span>
          </div>

          {isLoading ? (
            <p className="users-message" role="status">Loading users...</p>
          ) : error ? (
            <div className="users-message users-error" role="alert">
              <p>{error}</p>
              <button className="users-retry-button" onClick={fetchUsers}>
                Try again
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className="users-empty-state">
              <div className="users-empty-icon" aria-hidden="true">
                <span />
                <span />
              </div>
              <h3>No users</h3>
              <p>No user data is available yet.</p>
            </div>
          ) : (
            <div className="users-table-wrap">
              <table className="users-table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Contact</th>
                    <th scope="col">Email</th>
                    <th scope="col">Date of birth</th>
                    <th scope="col">Age</th>
                    <th scope="col">Place</th>
                    <th scope="col">Password</th>
                    <th scope="col">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        {[user.firstname, user.surname].filter(Boolean).join(' ') || '—'}
                      </td>
                      <td>{user.contact || '—'}</td>
                      <td>{user.email || '—'}</td>
                      <td>{user.dateofbirth || '—'}</td>
                      <td>{getAge(user.dateofbirth)}</td>
                      <td>{user.place || '—'}</td>
                      <td>
                        {user.password ? (
                          <button
                            className="users-password-toggle"
                            type="button"
                            aria-label={`${visiblePasswords.has(user.id) ? 'Hide' : 'Show'} password for ${user.firstname || 'user'}`}
                            aria-pressed={visiblePasswords.has(user.id)}
                            onClick={() => {
                              setVisiblePasswords((currentPasswords) => {
                                const nextPasswords = new Set(currentPasswords)
                                if (nextPasswords.has(user.id)) {
                                  nextPasswords.delete(user.id)
                                } else {
                                  nextPasswords.add(user.id)
                                }
                                return nextPasswords
                              })
                            }}
                          >
                            {visiblePasswords.has(user.id) ? user.password : '********'}
                          </button>
                        ) : (
                          <span aria-label="Password unavailable">Unavailable</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="users-delete-button"
                          type="button"
                          aria-label={`Delete ${user.firstname || 'user'}`}
                          onClick={() => confirmDelete(user)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12H7L6 9Zm3 2v8h2v-8H9Zm4 0v8h2v-8h-2Z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Users
