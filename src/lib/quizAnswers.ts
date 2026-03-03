const STORAGE_KEY = 'quiz_answers';

export interface QuizAnswer {
  question: string;
  answer: string;
}

export function saveQuizAnswer(question: string, answer: string) {
  const answers = getQuizAnswers();
  // Replace existing answer for the same question
  const idx = answers.findIndex((a) => a.question === question);
  if (idx >= 0) {
    answers[idx].answer = answer;
  } else {
    answers.push({ question, answer });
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
