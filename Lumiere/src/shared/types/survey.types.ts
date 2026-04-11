export type SurveyQuestion = {
  id: string
  prompt: string
  type?: string
  options?: { id: string; label: string }[]
}

export type ActiveSurveyResponse = {
  id?: string
  title?: string
  questions: SurveyQuestion[]
}

export type SurveySubmitRequest = {
  answers: { questionId: string; answer: string | string[] }[]
}
