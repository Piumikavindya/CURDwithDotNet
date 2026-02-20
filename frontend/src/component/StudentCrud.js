import React, { use } from "react";
import { useState, useEffect } from "react";
import axios from "axios";

function StudentCrud() {

    const [student, setStudent] = useState({
        id: "",
        stname: "",
        course: ""
    })
    const [students, setStudents] = useState([])
    const [isEditing, setIsEditing] = useState(false);
    useEffect(() => {
        GetStudents();
    }, [])

    async function GetStudents() {
        var response = await axios.get("https://localhost:7126/api/Student/GetStudents");
        setStudents(response.data);
    }

    async function AddStudent() {
        await axios.post("https://localhost:7126/api/Student/AddStudents", {
            stname: student.stname,
            scourse: student.course
        });
        setStudent({
            id: "",
            stname: "",
            course: ""
        });
        GetStudents();
    }

    async function EditStudent(index) {
        await axios.patch(`https://localhost:7126/api/Student/UpdateStudents/${student.id}`, {
            // id: student.id,
            stname: student.stname,
            scourse: student.course
        });
        setStudent({
            id: "",
            stname: "",
            course: ""
        });
        GetStudents();
    }
    const handleEdit = (index) => {
        const selectedStudent = students[index];
        setStudent(selectedStudent);
        setIsEditing(true);
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setStudent(prevStudent => ({
            ...prevStudent,
            [name]: value
        }));
    }


    return (
        <div>
            <form style={{ maxWidth: "400px", margin: "100px 250px 50px 380px" }}>
                <div className="form-group mb-6">
                    <label htmlFor="studentId">ID</label>
                    <input
                        type="text"
                        className="form-control"
                        id="studentId"
                        name="id"
                        placeholder="Enter ID"
                        value={student.id}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="studentName">Student Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="studentName"
                        name="stname"
                        placeholder="Enter Student Name"
                        value={student.stname}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="studentCourse">Student Course</label>
                    <input
                        type="text"
                        className="form-control"
                        id="studentCourse"
                        name="course"
                        placeholder="Enter Student Course"
                        value={student.course}
                        onChange={handleChange}
                    />
                </div>

                <button type="button" className="btn btn-primary w-100" onClick={isEditing ? EditStudent : AddStudent}>
                    {isEditing ? "Update" : "Submit"}
                </button>
            </form>

            <table className="table table-bordered table-striped shadow border-primary" style={{ maxWidth: "700px", margin: "50px 250px 50px 380px" }}>
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((students, index) => (
                        <tr key={index}>
                            <td>{students.id}</td>
                            <td>{students.stname}</td>
                            <td>{students.course}</td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => handleEdit(index)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                //    onClick={() => handleDelete(index)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                </tbody>
            </table>

        </div>
    );
}

export default StudentCrud;
