# Finance Tracker - Akıllı Finans Yönetimi

AI destekli makbuz ve fatura analiz sistemi ile harcamalarınızı otomatik takip edin.

## Özellikler

- **AI Görsel Analizi**: GPT-4 Vision ile makbuz ve faturaları otomatik analiz
- **Otomatik Veri Girişi**: Tarih, tutar, kategori ve firma bilgilerini otomatik çıkarma
- **Kullanıcı Yönetimi**: Supabase ile güvenli email authentication
- **Magic Link**: Şifresiz giriş desteği
- **Gerçek Zamanlı Dashboard**: Harcama istatistikleri ve görselleştirme
- **Kategori Bazlı Takip**: 9 farklı harcama kategorisi
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- **Dark Mode**: Karanlık tema desteği

## Teknoloji Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **AI**: OpenAI GPT-4 Vision API
- **Deployment**: Vercel (önerilen)

## Kurulum

### 1. Projeyi Klonlayın

```bash
git clone <repository-url>
cd TryFinanceTracker
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Supabase Kurulumu

1. [Supabase](https://supabase.com) hesabı oluşturun
2. Yeni bir proje oluşturun
3. Project Settings > API'den URL ve anon key'i kopyalayın

#### Database Tablosu Oluşturma

Supabase SQL Editor'de aşağıdaki SQL'i çalıştırın:

```sql
-- transactions tablosu
CREATE TABLE transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  category TEXT NOT NULL,
  merchant TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Index for better performance
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(date DESC);

-- Row Level Security (RLS) aktif et
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Kullanıcılar sadece kendi verilerini görebilir
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  USING (auth.uid() = user_id);

-- Kullanıcılar sadece kendi verilerini ekleyebilir
CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Kullanıcılar sadece kendi verilerini güncelleyebilir
CREATE POLICY "Users can update own transactions"
  ON transactions FOR UPDATE
  USING (auth.uid() = user_id);

-- Kullanıcılar sadece kendi verilerini silebilir
CREATE POLICY "Users can delete own transactions"
  ON transactions FOR DELETE
  USING (auth.uid() = user_id);
```

#### Storage Bucket Oluşturma

1. Supabase Dashboard > Storage'a gidin
2. "Create Bucket" butonuna tıklayın
3. Bucket adı: `receipts`
4. Public bucket seçeneğini açın
5. Kaydedin

### 4. OpenAI API Key

1. [OpenAI Platform](https://platform.openai.com) hesabı oluşturun
2. API Keys bölümünden yeni bir key oluşturun
3. Key'i kopyalayın

### 5. Environment Variables

`.env.local` dosyasını düzenleyin:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Uygulamayı Çalıştırın

```bash
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## Kullanım

1. **Kayıt Olun**: Ana sayfadan "Ücretsiz Başla" butonuna tıklayın
2. **Email Doğrulama**: Email adresinize gelen doğrulama linkine tıklayın
3. **Giriş Yapın**: Email ve şifreniz veya Magic Link ile giriş yapın
4. **Makbuz Yükleyin**: Dashboard'da "Makbuz/Fatura Yükle" bölümünden görsel yükleyin
5. **Otomatik Analiz**: AI görüntüyü analiz edip bilgileri otomatik çıkaracak
6. **Takip Edin**: İşlemlerinizi ve istatistiklerinizi görüntüleyin

## Proje Yapısı

```
TryFinanceTracker/
├── app/
│   ├── api/
│   │   └── analyze/       # AI analiz API endpoint
│   ├── auth/
│   │   ├── login/         # Giriş sayfası
│   │   └── signup/        # Kayıt sayfası
│   ├── dashboard/         # Ana dashboard
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── globals.css        # Global styles
├── components/
│   ├── DashboardClient.tsx    # Dashboard client component
│   ├── ImageUploader.tsx      # Görsel yükleme
│   └── TransactionList.tsx    # İşlem listesi
├── lib/
│   ├── supabase/
│   │   ├── client.ts      # Browser client
│   │   └── server.ts      # Server client
│   └── openai/
│       └── client.ts      # OpenAI client
├── types/
│   └── index.ts           # TypeScript type definitions
├── middleware.ts          # Auth middleware
└── package.json
```

## Kategoriler

- Gıda & Market
- Ulaşım
- Eğlence & Hobi
- Sağlık
- Faturalar
- Restoran & Cafe
- Alışveriş
- Eğitim
- Diğer

## Deployment (Vercel)

1. GitHub'a push edin
2. [Vercel](https://vercel.com) hesabı oluşturun
3. "Import Project" ile repository'yi içe aktarın
4. Environment variables'ları ekleyin
5. Deploy edin

Production URL'yi Supabase Authentication ayarlarına eklemeyi unutmayın!

## Güvenlik

- Row Level Security (RLS) ile veri güvenliği
- Her kullanıcı sadece kendi verilerini görebilir
- Güvenli authentication flow
- API route'ları authentication kontrolü yapıyor
- Environment variables ile sensitive data koruması

## Lisans

MIT

## Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır!

## Destek

Sorularınız için issue açabilirsiniz.
