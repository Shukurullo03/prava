import Question from '../models/question.model.js';
import Answer from '../models/answer.model.js';

export async function createQuestionWithAnswers(questionText, answers) {
  const question = await Question.create({ text: questionText });

  const answerData = answers.map(a => ({ ...a, questionId: question.id }));
  await Answer.bulkCreate(answerData);

  return question;
}

export async function getAllQuestionsWithAnswers() {
  return await Question.findAll({
    include: [{ model: Answer, attributes: ['id', 'text'] }]
  });
}

export async function checkTestResults(submittedAnswers) {
  let correctCount = 0;

  for (const submitted of submittedAnswers) {
    const answer = await Answer.findByPk(submitted.answerId);
    if (answer?.isCorrect) {
      correctCount++;
    }
  }

  return {
    total: submittedAnswers.length,
    correct: correctCount,
    percentage: Math.round((correctCount / submittedAnswers.length) * 100)
  };
}
