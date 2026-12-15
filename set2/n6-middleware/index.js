
// Name: Mikko Catinguel
// Section: IV-BSIT C
// Activity: N6 - Middleware and API Testing
// Date: December 15, 2026
// Reference: ChatGPT-assisted practice example

const express = require("express");

const app = express();
const PORT = 8000;

// Custom logger middleware
function logger(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(
        `[${dateTime}] ${req.method} ${req.originalUrl}`
    );

    next();
}

// Custom JSON middleware
function jsonHeader(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Register middleware before routes
app.use(logger);
app.use(jsonHeader);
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

// GET all courses
app.get("/api/courses", (req, res) => {
    res.status(200).json(courses);
});

// GET single course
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

// POST new course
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

// PUT update course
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

// DELETE course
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

// Unknown endpoints
app.use((req, res) => {
    res.status(404).json({
        message: "Endpoint not found."
    });
});

// Error handling middleware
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
    console.log("N6 - MIDDLEWARE AND API TESTING");
    console.log("====================================");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Logger middleware is active.");
});
