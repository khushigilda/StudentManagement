import './App.css'
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = "http://localhost:8081/students"

function App() {

  // STUDENT STATES
  const [students, setStudents] = useState([])

  const [name, setName] = useState("")
  const [course, setCourse] = useState("")
  const [marks, setMarks] = useState("")

  // AUTH STATES
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  // EDIT STATE
  const [editId, setEditId] = useState(null)

  // CHECK TOKEN ON PAGE LOAD
  useEffect(() => {

    const token = localStorage.getItem("token")

    if (token) {
      fetchStudents()
    }

  }, [])

  // REGISTER USER
  const registerUser = async () => {

    try {

      await axios.post(
        "http://localhost:8081/auth/register",
        {
          username,
          password
        }
      )

      alert("User Registered Successfully")

    } catch (error) {

      console.log(error)

    }
  }

  // LOGIN USER
  const loginUser = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8081/auth/login",
        {
          username,
          password
        }
      )

      localStorage.setItem(
        "token",
        response.data.token
      )

      alert("Login Successful")

      fetchStudents()

    } catch (error) {

      console.log(error)

    }
  }

  // FETCH STUDENTS
  const fetchStudents = async () => {

    try {

      const response = await axios.get(
        API_URL,
        {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`
          }
        }
      )

      setStudents(response.data)

    } catch (error) {

      console.log(error)

    }
  }

  // RESET FORM
  const resetForm = () => {

    setName("")
    setCourse("")
    setMarks("")
    setEditId(null)

  }

  // ADD / UPDATE STUDENT
  const addStud = async () => {

    if (!name || !course || !marks) {

      alert("All fields are necessary")
      return

    }

    // MARKS VALIDATION
    if (marks < 0 || marks > 100) {

      alert("Marks must be between 0 and 100")
      return

    }

    const student = {
      name,
      course,
      marks: Number(marks),
    }

    try {

      if (editId !== null) {

        await axios.put(
          `${API_URL}/${editId}`,
          student,
          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
          }
        )

      } else {

        await axios.post(
          API_URL,
          student,
          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
          }
        )

      }

      fetchStudents()
      resetForm()

    } catch (error) {

      console.log(error)

    }
  }

  // DELETE STUDENT
  const deleteStud = async (id) => {

    try {

      await axios.delete(
        `${API_URL}/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`
          }
        }
      )

      fetchStudents()

    } catch (error) {

      console.log(error)

    }
  }

  // EDIT STUDENT
  const editStud = (student) => {

    setName(student.name)
    setCourse(student.course)
    setMarks(student.marks)

    setEditId(student.id)

  }

  // LOGOUT
  const logoutUser = () => {

    localStorage.removeItem("token")

    setStudents([])

    alert("Logged Out")

  }

  return (

    <div className="container py-5">

      {/* AUTH BOX */}

      <div className="main-box p-4 mb-4">

        <h2 className="title text-center mb-4">
          Authentication
        </h2>

        <div className="row g-3">

          <div className="col-md-4">

            <input
              type="text"
              className="form-control custom-input"
              placeholder="Enter Username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

          </div>

          <div className="col-md-4">

            <input
              type="password"
              className="form-control custom-input"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

          </div>

          <div className="col-md-2">

            <button
              className="btn custom-btn w-100"
              onClick={registerUser}
            >
              Register
            </button>

          </div>

          <div className="col-md-2">

            <button
              className="btn btn-dark w-100"
              onClick={loginUser}
            >
              Login
            </button>

          </div>

        </div>

      </div>

      {/* STUDENT BOX */}

      <div className="main-box p-4">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h1 className="title">
            Student Management App
          </h1>

          <button
            className="btn btn-danger"
            onClick={logoutUser}
          >
            Logout
          </button>

        </div>

        <div className="row g-3 mb-4">

          <div className="col-md-3">

            <input
              type="text"
              className="form-control custom-input"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </div>

          <div className="col-md-3">

            <input
              type="text"
              className="form-control custom-input"
              placeholder="Enter Course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />

          </div>

          <div className="col-md-3">

            <input
              type="number"
              min="0"
              max="100"
              className="form-control custom-input"
              placeholder="Enter Marks"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
            />

          </div>

          <div className="col-md-3">

            <button
              className="btn custom-btn w-100"
              onClick={addStud}
            >
              {editId ? "Update Student" : "Add Student"}
            </button>

          </div>

        </div>

        <hr />

        <h2 className="student-title mb-4">
          Students List
        </h2>

        <div className="row">

          {students.map((student) => (

            <div
              className="col-md-4 mb-4"
              key={student.id}
            >

              <div className="student-card p-3">

                <h3>{student.name}</h3>

                <p>
                  <strong>Course :</strong>
                  {" "}
                  {student.course}
                </p>

                <p>
                  <strong>Marks :</strong>
                  {" "}
                  {student.marks}
                </p>

                <div className="d-flex gap-2">

                  <button
                    className="btn btn-light w-50"
                    onClick={() => editStud(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-dark w-50"
                    onClick={() => deleteStud(student.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  )
}

export default App