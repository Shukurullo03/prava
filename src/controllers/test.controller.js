import {
  createQuestionWithAnswers,
  getAllQuestionsWithAnswers,
  checkTestResults
} from '../services/test.service.js';

export default {
  async createQuestion(req, res) {
    try {
      const { text, answers } = req.body;
      const question = await createQuestionWithAnswers(text, answers);
      res.status(201).json({ message: "Savol yaratildi", question });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async getQuestions(req, res) {
    try {
      const questions = await getAllQuestionsWithAnswers();
      res.json(questions);
    } catch (err) {
      res.status(500).json({ message: 'Xatolik', error: err.message });
    }
  },

  async submitAnswers(req, res) {
    try {
      const result = await checkTestResults(req.body.answers);
      res.json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}
