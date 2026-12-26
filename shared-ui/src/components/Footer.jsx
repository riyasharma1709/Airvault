
export default function Footer({
  brand = 'AIRvault',
  abn = 'ABN details to be confirmed',
}) {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-blue-400">
          {brand}
        </h2>

        <p className="mt-3 text-gray-300">
          Your trusted digital platform.
        </p>

        <p className="mt-4 text-sm text-gray-400">
          Guildford, Australia | {abn}
        </p>

        <p className="mt-4 text-sm text-gray-500">
          © {new Date().getFullYear()} {brand}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
