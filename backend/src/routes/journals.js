import express from 'express';
import {
  getAllJournals,
  getJournalById,
  getJournalByIssn,
  createJournal,
  updateJournal,
  deleteJournal,
  searchJournals,
  getStatistics,
  getJournalsBySubject,
  getJournalsByLevel
} from '../controllers/journalController.js';

const router = express.Router();

// Statistics endpoints
router.get('/stats', getStatistics);

// Search endpoint
router.get('/search', searchJournals);

// Subject and Level endpoints
router.get('/subject/:subject', getJournalsBySubject);
router.get('/level/:level', getJournalsByLevel);

// Main CRUD endpoints
router.get('/', getAllJournals);
router.post('/', createJournal);
router.get('/issn/:issn', getJournalByIssn);
router.get('/:id', getJournalById);
router.put('/:id', updateJournal);
router.delete('/:id', deleteJournal);

export default router;
