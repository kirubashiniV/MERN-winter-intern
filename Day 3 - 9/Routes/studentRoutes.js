import express from "express";
import upload from "./middleware/Upload.js";

const router = express.Router();
const students = [];
let nextId = 1;

router.get("/", (req, res) => {
    res.status(200).json(students);
});

router.get("/:id", (req, res) => {
    const student = students.find((item) => item.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
});

router.post("/", upload.single("image"), (req, res) => {
    const { name, email } = req.body;
    const age = Number(req.body.age);

    if (typeof name !== "string" || name.trim() === "" ||
        !Number.isInteger(age) || age < 0 ||
        typeof email !== "string" || email.trim() === "") {
        return res.status(400).json({
            message: "Provide a name, a non-negative whole-number age, and an email"
        });
    }

    const student = {
        id: nextId++,
        name: name.trim(),
        age,
        email: email.trim(),
        image: req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}` : null
    };

    students.push(student);
    res.status(201).json(student);
});

router.put("/:id", upload.single("image"), (req, res) => {
    const student = students.find((item) => item.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, email } = req.body;
    const age = Number(req.body.age);

    if (typeof name !== "string" || name.trim() === "" ||
        !Number.isInteger(age) || age < 0 ||
        typeof email !== "string" || email.trim() === "") {
        return res.status(400).json({
            message: "Provide a name, a non-negative whole-number age, and an email"
        });
    }

    student.name = name.trim();
    student.age = age;
    student.email = email.trim();
    if (req.file) {
        student.image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    }

    res.status(200).json(student);
});

router.delete("/:id", (req, res) => {
    const studentIndex = students.findIndex((item) => item.id === Number(req.params.id));

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(studentIndex, 1);
    res.status(204).send();
});

export default router;