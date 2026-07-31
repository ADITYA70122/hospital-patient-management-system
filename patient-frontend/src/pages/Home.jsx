import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import PatientTable from "../components/PatientTable";

import { getPatients } from "../services/patientService";
import PatientForm from "../components/PatientForm";

function Home() {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editPatient, setEditPatient] = useState(null);
  

  useEffect(() => {

    loadPatients();

  }, []);

  const loadPatients = async () => {

    try {

      const response = await getPatients();

      setPatients(response.data);
      setFilteredPatients(response.data);

    }

    catch (error) {

      console.error(error);

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <>

      <Navbar />

      <div className="container-fluid py-4">

        <SearchBar
          patients={patients}
          setFilteredPatients={setFilteredPatients}
        />

        <div className="row">

          <div className="col-lg-4">

            <div className="card shadow-sm mb-4">

              <div className="card-header bg-primary text-white">

                <h5 className="mb-0">

                  Add / Update Patient

                </h5>

              </div>

              <div className="card-body">

                <PatientForm
                  loadPatients={loadPatients}
                  editPatient={editPatient}
                  setEditPatient={setEditPatient} />

              </div>

            </div>

          </div>

          <div className="col-lg-8">

            <div className="card shadow-sm">

              <div className="card-header bg-success text-white">

                <h5 className="mb-0">

                  Patient Records

                </h5>

              </div>

              <div className="card-body">

                <PatientTable
                  patients={filteredPatients}
                  loading={loading}
                  loadPatients={loadPatients}
                  setEditPatient={setEditPatient}

                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  );

}

export default Home;