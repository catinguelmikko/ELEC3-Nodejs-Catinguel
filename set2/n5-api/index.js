
// Name: Mikko Catinguel
// Section: IV-BSIT C
// Activity: N5 - REST-style API
// Date: December 15, 2026
// Reference: ChatGPT-assisted practice example

const express = require("express");

const app = express();
const PORT = 8000;

app.use(express.json());

let courses = [
    { id: 1, name: "Web Development", units: 3 },
    { id: 2, name: "Database Systems", units: 3 },
    { id: 3, name: "Computer Programming", units: 3 }
];

let nextId = 4;

function validCourse(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        Number.isInteger(data.units) &&
        data.units > 0;
}

// GET - Retrieve all courses
app.get("/api/courses", (req, res) => {
    res.status(200).json(courses);
});

// GET - Retrieve a single course
app.get("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({
            message: "Course not found."
        });
    }

    res.status(200).json(course);
});

// POST - Add a new course
app.post("/api/courses", (req, res) => {
    if (!validCourse(req.body)) {
        return res.status(400).json({
            message: "Enter a valid course name and units."
        });
    }

    const newCourse = {
        id: nextId++,
        name: req.body.name.trim(),
        units: req.body.units
    };

    courses.push(newCourse);

    res.status(201).json(newCourse);
});

// PUT - Update an existing course
app.put("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({
            message: "Course not found."
        });
    }

    if (!validCourse(req.body)) {
        return res.status(400).json({
            message: "Enter a valid course name and units."
        });
    }

    course.name = req.body.name.trim();
    course.units = req.body.units;

    res.status(200).json(course);
});

// DELETE - Remove a course
app.delete("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Course not found."
        });
    }

    const deletedCourse = courses.splice(index, 1)[0];

    res.status(200).json({
        message: "Course deleted successfully.",
        course: deletedCourse
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Endpoint not found."
    });
});

// Handle request errors
app.use((err, req, res, next) => {
    const status = err.status === 400 ? 400 : 500;

    res.status(status).json({
        message: status === 400
            ? "Invalid request body."
            : "Internal server error."
    });
});

app.listen(PORT, () => {
    console.log("====================================");
    console.log("MIKKO CATINGUEL");
    console.log("IV-BSIT C");
    console.log("N5 - COURSE MANAGEMENT REST API");
    console.log("====================================");
    console.log(`Server running at http://localhost:${PORT}`);
});
