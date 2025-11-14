type ClientDetailItemProps = {
    label: string
    data: string
    icon?: React.ReactNode
}

export default function ClientDetailItem({ label, data, icon }: ClientDetailItemProps) {
  return (
    <div className="flex items-center gap-3 py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      {icon && (
        <div className="text-purple-500 shrink-0">
          {icon}
        </div>
      )}
      <div className="flex-1">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">{label}</p>
        <p className="font-medium text-gray-800">{data}</p>
      </div>
    </div>
  )
}
