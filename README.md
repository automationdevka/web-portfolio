# Сайт-визитка Олександра Куцоконя

Многостраничный сайт на [Astro](https://astro.build) на трёх языках (RU / UA / EN):
главная, обо мне, опыт, навыки, блог, контакты и скачивание резюме (PDF).
Публикуется бесплатно на GitHub Pages.

## Запуск на компьютере

Нужен Node.js 22.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # готовый сайт в папке dist/
```

## Где менять текст

Весь контент лежит в Markdown-файлах в `src/content/`:

| Что | Файл |
| --- | --- |
| Имя, заголовок, цифры на главной, текст «Обо мне», образование, сертификаты | `src/content/about/ru.md`, `ua.md`, `en.md` |
| Места работы (одна компания = один файл, порядок — поле `order`) | `src/content/experience/<язык>/NN-компания.md` |
| Навыки | `src/content/skills/ru.md`, `ua.md`, `en.md` |
| Статьи блога | `src/content/blog/<язык>/<адрес-статьи>.md` |
| Надписи меню и кнопок, e-mail, LinkedIn, файлы резюме | `src/i18n.ts` |
| PDF-резюме | `public/cv/` |

### Новая статья в блоге

Создайте файл, например `src/content/blog/ru/oracle-indexes.md`:

```markdown
---
title: Индексы в Oracle: что важно знать
description: Короткое описание для списка статей и поисковиков.
date: 2027-01-15
tags: [oracle, sql]
draft: false   # true — черновик, на сайт не попадёт
---

Текст статьи в Markdown.
```

Имя файла становится адресом: `/ru/blog/oracle-indexes/`. Перевод статьи — такой же файл в папках `ua/` и `en/`.

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub и отправьте код в ветку `main`.
2. В репозитории: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Каждый push в `main` запускает `.github/workflows/deploy.yml` и обновляет сайт.

Адрес сайта:
- репозиторий `<логин>.github.io` → `https://<логин>.github.io/`
- любой другой, например `portfolio` → `https://<логин>.github.io/portfolio/`

Подпапку (`/portfolio/`) workflow подставляет сам, в коде ничего менять не нужно.

## Первая версия

`legacy/index.html` — исходный одностраничный макет, из которого взят дизайн.
