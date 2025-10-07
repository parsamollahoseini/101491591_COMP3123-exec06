const noteModel = require('../models/NotesModel.js');
const express = require('express');
const noteRoutes = express.Router();

// CREATE - Create a new Note
// POST: http://localhost:8081/api/notes
noteRoutes.post('/notes', async (req, res) => {
    // Validate request
    if (!req.body.noteTitle || !req.body.noteDescription) {
        return res.status(400).send({
            message: "Note title and description are required"
        });
    }

    try {
        // Create a new note
        const note = new noteModel({
            noteTitle: req.body.noteTitle,
            noteDescription: req.body.noteDescription,
            priority: req.body.priority || 'MEDIUM'
        });

        // Save note to database
        const data = await note.save();

        res.status(201).send({
            message: "Note created successfully",
            note: data
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || "Some error occurred while creating the Note."
        });
    }
});

// READ - Retrieve all Notes
// GET: http://localhost:8081/api/notes
noteRoutes.get('/notes', async (req, res) => {
    try {
        const notes = await noteModel.find();
        res.status(200).send(notes);
    } catch (error) {
        res.status(500).send({
            message: error.message || "Some error occurred while retrieving notes."
        });
    }
});

// READ - Retrieve a single Note with noteId
// GET: http://localhost:8081/api/notes/:noteId
noteRoutes.get('/notes/:noteId', async (req, res) => {
    try {
        const note = await noteModel.findById(req.params.noteId);

        if (!note) {
            return res.status(404).send({
                message: "Note not found with id " + req.params.noteId
            });
        }

        res.status(200).send(note);
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).send({
                message: "Note not found with id " + req.params.noteId
            });
        }
        res.status(500).send({
            message: "Error retrieving note with id " + req.params.noteId
        });
    }
});

// UPDATE - Update a Note with noteId
// PUT: http://localhost:8081/api/notes/:noteId
noteRoutes.put('/notes/:noteId', async (req, res) => {
    // Validate request
    if (!req.body.noteTitle && !req.body.noteDescription && !req.body.priority) {
        return res.status(400).send({
            message: "Please provide at least one field to update"
        });
    }

    try {
        // Update dateUpdated field
        req.body.dateUpdated = Date.now();

        // Find note and update
        const note = await noteModel.findByIdAndUpdate(
            req.params.noteId,
            req.body,
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).send({
                message: "Note not found with id " + req.params.noteId
            });
        }

        res.status(200).send({
            message: "Note updated successfully",
            note: note
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).send({
                message: "Note not found with id " + req.params.noteId
            });
        }
        res.status(500).send({
            message: "Error updating note with id " + req.params.noteId
        });
    }
});

// DELETE - Delete a Note with noteId
// DELETE: http://localhost:8081/api/notes/:noteId
noteRoutes.delete('/notes/:noteId', async (req, res) => {
    try {
        const note = await noteModel.findByIdAndDelete(req.params.noteId);

        if (!note) {
            return res.status(404).send({
                message: "Note not found with id " + req.params.noteId
            });
        }

        res.status(200).send({
            message: "Note deleted successfully!",
            note: note
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).send({
                message: "Note not found with id " + req.params.noteId
            });
        }
        res.status(500).send({
            message: "Could not delete note with id " + req.params.noteId
        });
    }
});

module.exports = noteRoutes;