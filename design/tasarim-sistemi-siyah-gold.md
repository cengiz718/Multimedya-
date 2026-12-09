---
name: "Vakit — Siyah & Gold Tasarım Sistemi"
description: "Siyah, Altın (Gold) ve Beyaz yüksek kontrastlı, dinamik efektli lüks multimedya tasarım sistemi."
---

## Overview

Vakit Siyah & Gold, Android TV ve Android Mobil için tasarlanmış **Lüks Sinematik Dinamik (Black, Gold & White)** görsel yönünü tanımlar. Derin obsidyen siyah zeminler üzerinde parlayan şampanya altın (`#D4AF37`) vurgular ve net beyaz (`#FFFFFF`) tipografi ile premium bir sinema ve yayın atmosferi kurar. GPU dostu `transform` ve `opacity` animasyonları (altın ışık geçişleri, canlı ses ekolayzer çubukları, odak büyütme ve akıcı kart yükselmeleri) düşük RAM'li cihazlarda bile akıcı çalışır.

## Colors

Palet; derin obsidyen siyah (`#0D0E12`) yüzeyler, saf altın (`#D4AF37`) birincil odak ve eylem rengi, saf beyaz (`#FFFFFF`) ikincil yüksek kontrast vurgusu ve sıcak şampanya gri (`#D0C5AF`) ikincil metin tonlarından oluşur.

- **Primary (Gold):** Aktif kumanda odağı, birincil izleme butonları ve altın kenar parlamaları için kullanılır.
- **Secondary (White):** Yüksek kontrastlı başlıklar, ikincil butonlar ve net ayrım çizgileri için kullanılır.
- **Surface Tiers:** Katmanlı siyah-antrasit tonları (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) derinlik hissini bulanıklık olmadan verir.

```yaml
colors:
  primary: "#D4AF37"
  on-primary: "#241A00"
  primary-container: "#E9C349"
  on-primary-container: "#241A00"
  gold-soft: "#FFE088"
  secondary: "#FFFFFF"
  on-secondary: "#1A1B20"
  secondary-container: "#E2E2E2"
  on-secondary-container: "#1A1C1C"
  live: "#FF5449"
  on-live: "#000000"
  error: "#FFB4AB"
  on-error: "#690005"
  background: "#0D0E12"
  on-background: "#FFFFFF"
  surface: "#0D0E12"
  surface-dim: "#08090C"
  surface-bright: "#2F303A"
  surface-container-lowest: "#08090C"
  surface-container-low: "#14151B"
  surface-container: "#1A1B22"
  surface-container-high: "#24252E"
  surface-container-highest: "#2F303A"
  on-surface: "#FFFFFF"
  on-surface-variant: "#D0C5AF"
  outline: "#99907C"
  outline-variant: "#363020"
```

## Typography

Başlıklarda yüksek kontrastlı editoryal **Bodoni Moda**, arayüz metinlerinde geometrik ve net **Raleway**, zaman kodları ve teknik verilerde **JetBrains Mono** kullanılır.

```yaml
typography:
  display-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Bodoni Moda"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

4px temel adımına oturan 8px ritimli esnek ızgara (Fluid Grid) kullanılır. Android TV'de sol kenar navigasyonu ile geniş sinematik sahne; mobilde üst durum başlığı ve alt yüzen navigasyon çubuğu yer alır.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Siyah yüzeyler üzerinde derinlik; ince altın kenar çizgileri (`outline-variant`), tonal siyah katmanlar ve seçili kartlarda hafif altın hale efekti ile sağlanır.

## Shapes

Keskin ve rafine köşe yarıçapları (kartlarda `16px`, buton ve rozetlerde `9999px` veya `12px`) lüks ve modern bir çerçeve oluşturur.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Hareketler yalnızca GPU dostu `transform` ve `opacity` özelliklerini kullanır. Aktif butonlarda altın ışık parlaması, canlı yayınlarda ritmik ses ekolayzer çubukları ve kumanda odağında akıcı ölçeklenme (`scale`) uygulanır.

```yaml
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: ease-in
```

## Voice & Content Strategy

Tüm arayüz tamamen Türkçe, kısa ve seçkindir. Eylem butonları doğrudan fiil ile başlar ("Hemen İzle", "Canlı Yayına Geç", "Listeye Ekle"). Sayılar ve saatler `tabular-nums` ile hizalanır.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
