import { http } from '@/core/config/axios'
import type { ActiveSurveyResponse, SurveySubmitRequest } from '@/shared/types/survey.types'

export const surveyService = {
  async getActive(): Promise<ActiveSurveyResponse> {
    const { data } = await http.get<ActiveSurveyResponse>('/survey/active')
    return data
  },

  async submit(body: SurveySubmitRequest): Promise<unknown> {
    const { data } = await http.post<unknown>('/survey/submit', body)
    return data
  },
}
