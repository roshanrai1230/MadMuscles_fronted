import QuizQuestion from '../models/QuizQuestion.js';

export const getQuizQuestions = async (req, res) => {
  try {
    const questions = await QuizQuestion.find({}).sort({ step: 1 });
    res.json(questions);
  } catch (error) {
    console.error('Get quiz questions error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const createQuizQuestion = async (req, res) => {
  const { step, questionText, type, options, placeholder, category } = req.body;

  try {
    const question = new QuizQuestion({
      step,
      questionText,
      type,
      options,
      placeholder,
      category
    });

    const createdQuestion = await question.save();
    res.status(201).json(createdQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateQuizQuestion = async (req, res) => {
  const { step, questionText, type, options, placeholder, category } = req.body;

  try {
    const question = await QuizQuestion.findById(req.params.id);

    if (question) {
      question.step = step !== undefined ? step : question.step;
      question.questionText = questionText || question.questionText;
      question.type = type || question.type;
      question.options = options || question.options;
      question.placeholder = placeholder !== undefined ? placeholder : question.placeholder;
      question.category = category || question.category;

      const updatedQuestion = await question.save();
      res.json(updatedQuestion);
    } else {
      res.status(404).json({ message: 'Quiz question not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteQuizQuestion = async (req, res) => {
  try {
    const question = await QuizQuestion.findById(req.params.id);

    if (question) {
      await question.deleteOne();
      res.json({ message: 'Quiz question removed' });
    } else {
      res.status(404).json({ message: 'Quiz question not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
