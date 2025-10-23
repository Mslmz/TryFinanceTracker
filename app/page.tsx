import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <main className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Finance Tracker
        </h1>

        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8">
          Makbuz ve faturalarınızı AI ile otomatik analiz edin
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/auth/login"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Giriş Yap
          </Link>
          <Link
            href="/auth/signup"
            className="px-8 py-4 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-lg border-2 border-blue-600"
          >
            Ücretsiz Başla
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">Fotoğraf Çek</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Makbuz veya faturanızı telefon kameranızla çekin
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI Analizi</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Yapay zeka otomatik olarak bilgileri çıkarır
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Takip Et</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Harcamalarınızı kategorilere göre görüntüleyin
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
