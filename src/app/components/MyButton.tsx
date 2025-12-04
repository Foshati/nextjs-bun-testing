"use client"

type Props = {
  label?: string
}

export default function MyButton({ label = "Click Me" }: Props) {
  return (
    <button
      type="button"
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      {label}
    </button>
  )
}
