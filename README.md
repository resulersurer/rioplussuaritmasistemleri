# Rio Plus

Next.js tanıtım sitesi ve filtre bakım takibi için yönetim paneli. Ana sayfa `/`, yönetim paneli `/panel` adresindedir.

## Kurulum

1. Kendi Neon projenizi oluşturun. Neon SQL Editor’da [başlangıç şemasını](db/001_initial.sql) ve ardından [kasa şemasını](db/002_cash_movements.sql) ve [eski müşteri şemasını](db/003_legacy_customers.sql) sırayla çalıştırın.
2. `.env.example` dosyasını `.env.local` olarak kopyalayın ve aşağıdaki değerleri doldurun. Vercel projenizin Production ortamına aynı değişkenleri tanımlayın.
3. Yerelde `npm ci` ve `npm run dev` çalıştırın. Derleme için `npm run build` kullanın.
4. Vercel'e Next.js projesi olarak yayınlayın. Depodaki `vercel.json` günlük kontrolü yapılandırır.

| Değişken | Değer |
| --- | --- |
| `DATABASE_URL` | Ayrı Neon projenizin pooled Postgres bağlantı adresi |
| `ADMIN_PASSWORD` | Yönetim panelinde kullanılan parola |
| `SESSION_SECRET` | En az 32 karakterli rastgele oturum anahtarı |
| `CRON_SECRET` | Vercel Cron kimlik doğrulaması için ayrı bir rastgele anahtar |
| `CONTACT_PHONE` | Ana sayfadaki arama bağlantısı için isteğe bağlı uluslararası telefon numarası |

Rastgele değerler üretmek için her değişken için ayrı ayrı `openssl rand -hex 32` çalıştırabilirsiniz.

## Filtre bakım akışı

- Kurulum veya son filtre değişimine altı takvim ayı eklenir. Hedef ay daha kısa olduğunda ayın son günü kullanılır.
- Günlük görev 06.00 UTC'de planlanır ve bakım tarihi gelen veya geçen kayıtları kontrol eder. Bildirim müşteri ve bakım tarihi başına bir kez kaydedilir.
- Bildirim yönetim panelinde görünür. Filtre değişimi kaydedildiğinde sonraki bakım tarihi hesaplanır ve eski bildirim bekleyenler listesinden düşer.
- Hatırlatma, takvim bazlı bakım zamanını gösterir. Fiziksel filtre doluluk ölçümü ve müşteriye SMS, WhatsApp veya e-posta gönderimi bu sürümün kapsamı dışındadır.

[Neon bağlantısı](https://neon.com/docs/connect/connect-from-any-app) · [Vercel Cron](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs)

## Eski müşteri rehberi

`node scripts/import-customers.mjs "/yol/musteriler.vcf"` dosyayı inceler ve kayıt sayılarını verir. Aktarım ad ve telefon alanlarını kullanır. Aynı ad ve numaraya sahip kayıtlar bir kez alınır. Cihaz ve kurulum tarihi panelden sonradan eklenebilir.

Yükleme için önce kasa ve eski müşteri şemalarının hedef veritabanına uygulanmış olması gerekir. Hedef bağlantı `DATABASE_URL` olarak ayarlandığında komuta `--apply` eklemek veritabanına yazar.
