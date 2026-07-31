import Loader from "./Loader";
import NoData from "./NoData";
import { deletePatient } from "../services/patientService";

function PatientTable({ patients, loading, loadPatients,
    setEditPatient }) {

    if (loading) {
        return <Loader />;
    }

    if (patients.length === 0) {
        return <NoData />;
    }

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this patient?"
        );

        if (!confirmDelete) return;

        try {

            await deletePatient(id);

            loadPatients();

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Doctor</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th width="150">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        patients.map((patient) => (

                            <tr key={patient.id}>

                                <td>{patient.id}</td>
                                <td>{patient.patientName}</td>
                                <td>{patient.age}</td>
                                <td>{patient.gender}</td>
                                <td>{patient.doctorName}</td>
                                <td>{patient.department}</td>
                                <td>

                                    <span className="badge bg-success">

                                        {patient.status}

                                    </span>

                                </td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => setEditPatient(patient)}
                                    >
                                        <i className="bi bi-pencil-square"></i>
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(patient.id)}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default PatientTable;