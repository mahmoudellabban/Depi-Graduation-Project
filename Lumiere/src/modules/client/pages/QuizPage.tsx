import { Card, Steps, Typography } from 'antd'

const { Title, Paragraph } = Typography

export function QuizPage() {
  return (
    <div className="space-y-6">
      <div>
        <Title level={3} className="!mb-2">
          Skin quiz
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          Placeholder flow: submit answers transactionally on the backend, then refresh recommendations.
        </Paragraph>
      </div>

      <Card>
        <Steps
          direction="vertical"
          current={0}
          items={[
            { title: 'Skin type', description: 'Wire to `survey` endpoints.' },
            { title: 'Concerns', description: 'Map concerns to catalog filters.' },
            { title: 'Ingredients', description: 'Ingredient preferences + exclusions.' },
            { title: 'Results', description: 'Show cached recommendations + explainability.' },
          ]}
        />
      </Card>
    </div>
  )
}
