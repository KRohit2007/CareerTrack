import { validationResult } from "express-validator";
import Application from "../models/Application.js";

const allowedStatuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

export async function getApplications(req, res, next) {
  try {
    const { status, search } = req.query;
    const filter = { user: req.user._id };

    if (status && allowedStatuses.includes(status)) filter.status = status;
    if (search) {
      const safeSearch = search.trim().slice(0, 80);
      filter.$or = [
        { company: { $regex: safeSearch, $options: "i" } },
        { role: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const applications = await Application.find(filter).sort({ appliedDate: -1, createdAt: -1 });
    res.json(applications);
  } catch (error) {
    next(error);
  }
}

export async function createApplication(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

    const application = await Application.create({ ...req.body, user: req.user._id });
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
}

export async function getApplication(req, res, next) {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ message: "Application not found." });
    res.json(application);
  } catch (error) {
    next(error);
  }
}

export async function updateApplication(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ message: "Application not found." });
    res.json(application);
  } catch (error) {
    next(error);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ message: "Application not found." });
    res.json({ message: "Application deleted successfully." });
  } catch (error) {
    next(error);
  }
}
