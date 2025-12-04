export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            LINE Bot Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            AIキャラクターを搭載したLINE Botを簡単に作成。
            個人、企業、パーソナルトレーナー向けの健康管理Botプラットフォーム
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors">
              今すぐ始める
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
              デモを見る
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              🤖
            </div>
            <h3 className="text-xl font-semibold mb-3">AIキャラクター</h3>
            <p className="text-gray-600">
              スパルタモードや優しいモードなど、用途に応じたAIキャラクターを設定可能
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              📊
            </div>
            <h3 className="text-xl font-semibold mb-3">マルチテナント</h3>
            <p className="text-gray-600">
              複数のBotを管理し、それぞれ独立した設定とユーザーベースを持てます
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              🏥
            </div>
            <h3 className="text-xl font-semibold mb-3">健康管理</h3>
            <p className="text-gray-600">
              食事記録、体重管理、運動追跡などの健康機能を簡単に追加
            </p>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">料金プラン</h2>
          <p className="text-gray-600 mb-8">用途に応じて最適なプランをお選びください</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
            <h3 className="text-xl font-semibold mb-2">個人プラン</h3>
            <p className="text-3xl font-bold text-blue-600 mb-4">¥980<span className="text-sm text-gray-500">/月</span></p>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li>✓ 1個のBot作成</li>
              <li>✓ 月間1,000メッセージ</li>
              <li>✓ 50ユーザーまで</li>
              <li>✓ 基本分析</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-500 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
              人気
            </div>
            <h3 className="text-xl font-semibold mb-2">企業プラン</h3>
            <p className="text-3xl font-bold text-blue-600 mb-4">¥9,800<span className="text-sm text-gray-500">/月</span></p>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li>✓ 3個のBot作成</li>
              <li>✓ 月間10,000メッセージ</li>
              <li>✓ 500ユーザーまで</li>
              <li>✓ 詳細分析</li>
              <li>✓ API アクセス</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
            <h3 className="text-xl font-semibold mb-2">トレーナープラン</h3>
            <p className="text-3xl font-bold text-blue-600 mb-4">¥19,800<span className="text-sm text-gray-500">/月</span></p>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li>✓ 10個のBot作成</li>
              <li>✓ 月間50,000メッセージ</li>
              <li>✓ 1,000ユーザーまで</li>
              <li>✓ プロ分析</li>
              <li>✓ ホワイトラベル</li>
              <li>✓ 専用サポート</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}