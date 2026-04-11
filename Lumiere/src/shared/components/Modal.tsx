import { Modal as AntModal, type ModalProps } from 'antd'

export type AppModalProps = ModalProps

export function Modal(props: AppModalProps) {
  return <AntModal {...props} />
}
