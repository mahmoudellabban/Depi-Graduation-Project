import { Input as AntInput, type InputProps } from 'antd'

export type AppInputProps = InputProps

export function Input(props: AppInputProps) {
  return <AntInput {...props} />
}
