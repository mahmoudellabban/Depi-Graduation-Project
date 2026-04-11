import { Card as AntCard, type CardProps } from 'antd'

export type AppCardProps = CardProps

export function Card(props: AppCardProps) {
  return <AntCard {...props} />
}
