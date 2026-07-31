import { useState, useEffect } from "react";
import { addPatient, updatePatient } from "../services/patientService";

const initialState = {
    patientName: "",
    age: "",
    gender: "",
    doctorName: "",
    department: "",
    mobileNo: "",
    email: "",
    status: ""
};

function PatientForm({ loadPatients, editPatient,
    setEditPatient }) {

    const [patient, setPatient] = useState(initialState);

    useEffect(() => {

        if (editPatient) {

            setPatient(editPatient);

        }

    }, [editPatient]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setPatient({
            ...patient,
            [name]: value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editPatient) {

                await updatePatient(
                    editPatient.id,
                    patient
                );

                alert("Patient Updated Successfully");

            }

            else {

                await addPatient(patient);

                alert("Patient Added Successfully");

            }

            setPatient(initialState);

            setEditPatient(null);

            loadPatients();

        }

        catch (error) {

            console.error(error);

        }

    };
    {
        editPatient && (

            <button
                type="button"
                className="btn btn-secondary w-100 mt-2"
                onClick={() => {

                    setPatient(initialState);

                    setEditPatient(null);

                }}
            >
                Cancel
            </button>

        )
    }

    return (

        <form onSubmit={handleSubmit}>

            <div className="mb-3">
                <label className="form-label">Patient Name</label>

                <input
                    type="text"
                    name="patientName"
                    className="form-control"
                    value={patient.patientName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Age</label>

                <input
                    type="number"
                    name="age"
                    className="form-control"
                    value={patient.age}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">

                <label className="form-label">
                    Gender
                </label>

                <select
                    name="gender"
                    className="form-select"
                    value={patient.gender}
                    onChange={handleChange}
                    required
                >

                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Others</option>

                </select>

            </div>

            <div className="mb-3">

                <label className="form-label">
                    Doctor Name
                </label>

                <input
                    type="text"
                    name="doctorName"
                    className="form-control"
                    value={patient.doctorName}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="mb-3">

                <label className="form-label">
                    Department
                </label>

                <select
                    name="department"
                    className="form-select"
                    value={patient.department}
                    onChange={handleChange}
                    required
                >

                    <option value="">Select Department</option>

                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Orthopedics</option>
                    <option>General Medicine</option>

                </select>

            </div>

            <div className="mb-3">

                <label className="form-label">
                    Mobile Number
                </label>

                <input
                    type="text"
                    name="mobileNo"
                    className="form-control"
                    value={patient.mobileNo}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="mb-3">

                <label className="form-label">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={patient.email}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="mb-3">

                <label className="form-label">
                    Status
                </label>

                <select
                    name="status"
                    className="form-select"
                    value={patient.status}
                    onChange={handleChange}
                    required
                >

                    <option value="">Select Status</option>

                    <option>Admitted</option>
                    <option>Discharged</option>
                    <option>Under Observation</option>

                </select>

            </div>

            <button
                className="btn btn-primary w-100"
                type="submit"
            >
                {editPatient ? "Update Patient" : "Add Patient"}
            </button>

        </form>

    );

}

export default PatientForm;