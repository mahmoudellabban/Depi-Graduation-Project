import { Button as AntButton, type ButtonProps } from 'antd'

export type AppButtonProps = ButtonProps

export function Button(props: AppButtonProps) {
  return <AntButton {...props} />
}
