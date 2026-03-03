const STORAGE_KEY = 'quiz_answers';

export interface QuizAnswer {
  question: string;
  answer: string | string[];
}

/**
 * Save a single-select or free-text answer.
 * saveQuizAnswer('What is your goal?', 'Reduce pain')
 */
export function saveQuizAnswer(question: string, answer: string) {
  const answers = getQuizAnswers();
  const idx = answers.findIndex((a) => a.question === question);
  if (idx >= 0) {
    answers[idx].answer = answer;
  } else {
    answers.push({ question, answer });
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

/**
 * Save a multi-select answer (array of selected options).
 * saveQuizMultiAnswer('Select symptoms', ['Back pain', 'Knee pain'])
 */
export function saveQuizMultiAnswer(question: string, selectedAnswers: string[]) {
  const answers = getQuizAnswers();
  const idx = answers.findIndex((a) => a.question === question);
  if (idx >= 0) {
    answers[idx].answer = selectedAnswers;
  } else {
    answers.push({ question, answer: selectedAnswers });
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

export function getQuizAnswers(): QuizAnswer[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearQuizAnswers() {
  localStorage.removeItem(STORAGE_KEY);
}
