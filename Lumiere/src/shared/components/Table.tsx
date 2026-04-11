import { Table as AntTable, type TableProps } from 'antd'

export function Table<RecordType extends object = Record<string, unknown>>(
  props: TableProps<RecordType>,
) {
  return <AntTable<RecordType> {...props} />
}
