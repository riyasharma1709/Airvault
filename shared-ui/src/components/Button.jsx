
export default function Button({
  label = 'Click Me',
  onClick,
  type = 'button',
  variant = 'primary',
}) {
  const styles = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-5 py-2.5 rounded-lg font-semibold transition ${styles[variant]}`}
    >
      {label}
    </button>
  )
}
