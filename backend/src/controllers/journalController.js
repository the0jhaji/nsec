import { Journal } from '../models/journal.js';
import { getDB } from '../config/database.js';

let journalModel;

async function initializeJournalModel() {
  if (!journalModel) {
    const db = getDB();
    const collection = db.collection('journals');
    journalModel = new Journal(collection);
  }
  return journalModel;
}

export async function getAllJournals(req, res) {
  try {
    const journal = await initializeJournalModel();
    const { page = 1, limit = 20, subject, level } = req.query;
    const skip = (page - 1) * limit;

    let filter = {};
    if (subject) filter.subjectCollections = subject;
    if (level) filter.secondaryLevels = level;

    const journals = await journal.findAll(filter, {
      skip: parseInt(skip),
      limit: parseInt(limit)
    });
    const total = await journal.count(filter);

    res.json({
      success: true,
      data: journals,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getJournalById(req, res) {
  try {
    const journal = await initializeJournalModel();
    const data = await journal.findById(req.params.id);
    
    if (!data) {
      return res.status(404).json({ success: false, error: 'Journal not found' });
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getJournalByIssn(req, res) {
  try {
    const journal = await initializeJournalModel();
    const data = await journal.findByIssn(req.params.issn);
    
    if (!data) {
      return res.status(404).json({ success: false, error: 'Journal not found' });
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function createJournal(req, res) {
  try {
    const journal = await initializeJournalModel();
    
    // Validate required fields
    if (!req.body.issn || !req.body.title) {
      return res.status(400).json({
        success: false,
        error: 'ISSN and Title are required'
      });
    }

    // Check if journal already exists
    const existing = await journal.findByIssn(req.body.issn);
    if (existing) {
      return res.status(409).json({
        success: false,
        error: 'Journal with this ISSN already exists'
      });
    }

    const data = await journal.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function updateJournal(req, res) {
  try {
    const journal = await initializeJournalModel();
    const data = await journal.update(req.params.id, req.body);
    
    if (!data) {
      return res.status(404).json({ success: false, error: 'Journal not found' });
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function deleteJournal(req, res) {
  try {
    const journal = await initializeJournalModel();
    const deleted = await journal.delete(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Journal not found' });
    }

    res.json({ success: true, message: 'Journal deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function searchJournals(req, res) {
  try {
    const journal = await initializeJournalModel();
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required'
      });
    }

    const results = await journal.search(q);
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getStatistics(req, res) {
  try {
    const journal = await initializeJournalModel();
    const stats = await journal.getStats();
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getJournalsBySubject(req, res) {
  try {
    const journal = await initializeJournalModel();
    const { subject } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const journals = await journal.findBySubject(subject, {
      skip: parseInt(skip),
      limit: parseInt(limit)
    });
    const total = await journal.count({ subjectCollections: subject });

    res.json({
      success: true,
      data: journals,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getJournalsByLevel(req, res) {
  try {
    const journal = await initializeJournalModel();
    const { level } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const journals = await journal.findBySecondaryLevel(level, {
      skip: parseInt(skip),
      limit: parseInt(limit)
    });
    const total = await journal.count({ secondaryLevels: level });

    res.json({
      success: true,
      data: journals,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
