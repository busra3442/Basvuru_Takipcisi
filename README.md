<div align="center">

# 📌 Başvuru Takipçisi

**Staj ve iş başvurularını tek yerden takip eden full-stack web uygulaması.**

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-FB015B?logo=jsonwebtokens&logoColor=white)

<br />

<table>
  <tr>
    <th align="center">📊 Başvuru Paneli</th>
    <th align="center">🔐 Giriş & Kayıt Ekranı</th>
  </tr>
  <tr>
    <td align="center" valign="middle">
      <img width="460" alt="Başvuru Paneli" src="https://github.com/user-attachments/assets/506c2680-bdfd-4302-8a20-af62a1ae347b" />
    </td>
    <td align="center" valign="middle">
      <img width="420" alt="Giriş Ekranı" src="https://github.com/user-attachments/assets/feeba224-f148-4219-b9fd-edba027105ea" />
    </td>
  </tr>
</table>

</div>

## 💡 Proje Hakkında

Staj ararken onlarca şirkete başvurunca hangisine ne zaman başvurduğumu, hangisinden dönüş aldığımı takip etmek zorlaştı. Bu projeyi o ihtiyaçtan çıkardım: başvurularımı şirket, pozisyon, durum ve notlarıyla kaydedip duruma göre filtreleyebildiğim ve özet istatistiklerini görebildiğim bir uygulama.

Proje **REST API (Node.js + Express)** ile **arayüz (Next.js)** katmanlarını birbirinden ayıran, kimlik doğrulamalı ve çok kullanıcılı bir mimariyle geliştirildi.

## ✨ Özellikler

- 🔐 **Kimlik doğrulama:** E-posta ve şifre ile kayıt/giriş, JWT tabanlı oturum
- 📝 **Başvuru yönetimi:** Ekleme, listeleme, durum güncelleme ve silme (CRUD)
- 🔎 **Filtreleme:** Başvuruldu, Mülakat, Teklif, Reddedildi durumlarına göre
- 📊 **İstatistikler:** Toplam ve duruma göre başvuru sayıları (özet kartları)
- 👤 **Veri izolasyonu:** Her kullanıcı yalnızca kendi başvurularını görür ve değiştirebilir
- ✅ **Doğrulama ve hata yönetimi:** Geçersiz girdiler anlamlı hata mesajı ve doğru HTTP durum koduyla reddedilir
- 📱 **Duyarlı arayüz:** Mobil ve masaüstünde çalışır

## 🧰 Teknolojiler

| Katman | Teknoloji |
|---|---|
| Backend | Node.js, Express 5 |
| Veritabanı | SQLite (`better-sqlite3`) |
| Kimlik doğrulama | JSON Web Token (`jsonwebtoken`), `bcryptjs` |
| Frontend | Next.js (App Router), React |
| Stil | Saf CSS (harici UI kütüphanesi yok) |



Backend katmanlı yapıda tasarlandı: istek önce **route**'a, oradan **middleware** (JWT doğrulama) ve **controller**'a gider, controller veritabanıyla konuşur.



## 🚀 Kurulum

**Gereksinim:** Node.js 20 veya üzeri

```bash
git clone https://github.com/busra3442/Basvuru_Takipcisi.git
cd Basvuru_Takipcisi
```

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

`.env` dosyasındaki `JWT_SECRET` değerini uzun ve rastgele bir metinle değiştirin. Üretmek için:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

API `http://localhost:4000` adresinde çalışır. Sağlık kontrolü: `GET /api/health`

### 2. Frontend

Yeni bir terminalde:

```bash
cd frontend
npm install
npm run dev
```

Uygulama `http://localhost:3000` adresinde açılır. İlk kullanımda **Kayıt ol** ile hesap oluşturun.

### Ortam değişkenleri

| Değişken | Konum | Açıklama | Varsayılan |
|---|---|---|---|
| `PORT` | backend/.env | API portu | `4000` |
| `JWT_SECRET` | backend/.env | Token imzalama anahtarı | (zorunlu) |
| `NEXT_PUBLIC_API_URL` | frontend | API adresi | `http://localhost:4000/api` |

> **Not:** `better-sqlite3` yerel bir paket olduğu için kurulumda derleme uyarısı çıkarsa `npm rebuild better-sqlite3` komutunu çalıştırın.

## 📡 API Referansı

Korumalı endpoint'ler `Authorization: Bearer <token>` başlığı gerektirir.

| Metot | Endpoint | Açıklama | Giriş |
|---|---|---|---|
| `POST` | `/api/auth/register` | Kayıt ol | ❌ |
| `POST` | `/api/auth/login` | Giriş yap, token al | ❌ |
| `GET` | `/api/auth/me` | Giriş yapan kullanıcı | ✅ |
| `GET` | `/api/applications` | Başvuruları listele (`?status=interview`) | ✅ |
| `GET` | `/api/applications/stats` | Toplam ve duruma göre sayılar | ✅ |
| `GET` | `/api/applications/:id` | Tek başvuru | ✅ |
| `POST` | `/api/applications` | Yeni başvuru | ✅ |
| `PUT` | `/api/applications/:id` | Başvuru güncelle (gönderilen alanlar) | ✅ |
| `DELETE` | `/api/applications/:id` | Başvuru sil | ✅ |

### Örnek istekler

**Kayıt**

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@ornek.com","password":"123456"}'
```

```json
{ "token": "eyJhbGciOi...", "user": { "id": 1, "email": "demo@ornek.com" } }
```

**Başvuru ekleme**

```bash
curl -X POST http://localhost:4000/api/applications \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"company":"Acme Yazılım","position":"Backend Stajyeri","status":"interview"}'
```

**İstatistik**

```bash
curl http://localhost:4000/api/applications/stats -H "Authorization: Bearer $TOKEN"
```

```json
{ "total": 4, "byStatus": { "applied": 1, "interview": 1, "offer": 1, "rejected": 1 } }
```

### Durum kodları

| Kod | Anlamı |
|---|---|
| `200` / `201` / `204` | Başarılı / oluşturuldu / silindi |
| `400` | Geçersiz girdi (eksik alan, hatalı tarih, geçersiz durum) |
| `401` | Token yok, geçersiz veya süresi dolmuş |
| `404` | Kayıt bulunamadı (başkasının kaydı da 404 döner) |
| `409` | E-posta zaten kayıtlı |

## 🔒 Güvenlik Kararları

- **Şifreler bcrypt ile hashlenir**, düz metin saklanmaz.
- **SQL injection koruması:** Tüm sorgular parametreli (prepared statement) yazıldı.
- **Yetkilendirme:** Her sorguda `user_id` kontrolü var. Başka kullanıcının kaydına erişim denemesi `404` döner, kaydın var olup olmadığı bile sızdırılmaz.
- **Giriş hatası genel tutulur:** "E-posta veya şifre hatalı" mesajı hangisinin yanlış olduğunu belli etmez.
- **Gizli bilgiler repoda yok:** `.env` ve veritabanı dosyası `.gitignore`'da, repoda yalnızca `.env.example` var.
- **Token süresi:** JWT 7 gün geçerlidir.

## 📁 Proje Yapısı

```
Basvuru_Takipcisi/
├── backend/
│   └── src/
│       ├── config/        # Veritabanı bağlantısı ve tablo tanımları
│       ├── controllers/   # İş mantığı (auth, başvurular, istatistik)
│       ├── middleware/    # JWT doğrulama
│       ├── routes/        # Endpoint tanımları
│       └── server.js      # Uygulama girişi
├── frontend/
│   ├── app/               # Sayfalar (giriş, ana panel)
│   ├── components/        # Form, liste, istatistik kartları
│   └── lib/               # API istemcisi ve ortak sabitler
└── docs/                  # README görselleri
```

## 🧠 Geliştirme Notları

- Route sıralamasında `/stats`, `/:id`'den **önce** tanımlandı. Aksi halde Express "stats" ifadesini bir id sanır.
- Güncelleme endpoint'i kısmi güncellemeyi destekler: yalnızca gönderilen alanlar değişir, diğerleri korunur.
- Veritabanı olarak SQLite seçtim: ek kurulum gerektirmediği için projeyi herkes tek komutla çalıştırabilir. Katmanlı yapı sayesinde PostgreSQL'e geçmek yalnızca `config/db.js` ve sorguları etkiler.
- Commit'ler [Conventional Commits](https://www.conventionalcommits.org/) düzeninde (`feat:`, `docs:`, `chore:`) atıldı.

## 🗺️ Yol Haritası

- [ ] Başvuru düzenleme formu (şu an yalnızca durum değiştirilebiliyor)
- [ ] Daha renkli, canlı ve interaktif bir frontend tasarımı
- [ ] Otomatik testler (Jest + Supertest)
- [ ] Token'ı `localStorage` yerine `httpOnly` cookie'de saklama
- [ ] Rate limiting ve `helmet` ile ek güvenlik katmanı
- [ ] Sayfalama ve arama
- [ ] Docker ile tek komutla çalıştırma
- [ ] Canlı yayın (deploy)
