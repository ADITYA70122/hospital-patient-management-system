import { useState } from "react";

function SearchBar({
    patients,
    setFilteredPatients
}) {

    const [searchTerm, setSearchTerm] = useState("");

    const [mode, setMode] = useState("submit");

    const runSearch = (value) => {

        if (value.trim() === "") {

            setFilteredPatients(patients);

            return;

        }

        const result = patients.filter((patient) =>
            patient.patientName
                .toLowerCase()
                .includes(value.toLowerCase())
        );

        setFilteredPatients(result);

    };

    const handleChange = (e) => {

        const value = e.target.value;

        setSearchTerm(value);

        if (mode === "live") {

            runSearch(value);

        }

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (mode === "submit") {

            runSearch(searchTerm);

        }

    };

    const handleBlur = () => {

        if (mode === "blur") {

            runSearch(searchTerm);

        }

    };

    const handleClear = () => {

        setSearchTerm("");

        setFilteredPatients(patients);

    };

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <h5 className="mb-3">

                    Search Patient

                </h5>

                <div className="mb-3">

                    <div className="form-check form-check-inline">

                        <input
                            className="form-check-input"
                            type="radio"
                            checked={mode === "submit"}
                            onChange={() => setMode("submit")}
                        />

                        <label className="form-check-label">

                            Submit Search

                        </label>

                    </div>

                    <div className="form-check form-check-inline">

                        <input
                            className="form-check-input"
                            type="radio"
                            checked={mode === "live"}
                            onChange={() => setMode("live")}
                        />

                        <label className="form-check-label">

                            Live Search

                        </label>

                    </div>

                    <div className="form-check form-check-inline">

                        <input
                            className="form-check-input"
                            type="radio"
                            checked={mode === "blur"}
                            onChange={() => setMode("blur")}
                        />

                        <label className="form-check-label">

                            Blur Search

                        </label>

                    </div>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-8">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search Patient Name..."
                                value={searchTerm}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />

                        </div>

                        <div className="col-md-2 d-grid">

                            <button
                                className="btn btn-primary"
                                type="submit"
                            >
                                Search
                            </button>

                        </div>

                        <div className="col-md-2 d-grid">

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleClear}
                            >
                                Clear
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default SearchBar;