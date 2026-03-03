import React, { useState } from 'react'

const ControlledForm2 = () => {

  const [form, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    course: ""
  })

  const { username, email, password, course } = form;

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData({
      ...form,
      [name]: value
    })
  }

  const handleForm = (e) => {
    e.preventDefault()

    // Send data to backend here
    console.log(form)

    // Reset form
    setFormData({
      username: "",
      email: "",
      password: "",
      course: ""
    })
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <form onSubmit={handleForm}>

        <div>
          <input
            type="text"
            placeholder="Your Name"
            name="username"
            value={username}
            onChange={handleInput}
          />
        </div>

        <br />

        <div>
          <input
            type="email"
            placeholder="Your Email"
            name="email"
            value={email}
            onChange={handleInput}
          />
        </div>

        <br />

        <div>
          <input
            type="password"
            placeholder="Your Password"
            name="password"
            value={password}
            onChange={handleInput}
          />
        </div>

        <br />

        <div>
          <label>Course: </label>
          <select
            name="course"
            value={course}
            onChange={handleInput}
          >
            <option value="">Select Course</option>
            <option value="B.Tech">B.Tech</option>
            <option value="B.Sc">B.Sc</option>
            <option value="MCA">MCA</option>
            <option value="M.Tech">M.Tech</option>
          </select>
        </div>

        <br />

        <button type="submit">Submit</button>

      </form>
    </div>
  )
}

export default ControlledForm2