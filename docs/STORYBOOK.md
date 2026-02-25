# Storybook

Use Storybook for component examples and visual checks for `Calendar`, `DatePicker`, and `DateRangePicker`.

## Links

- Live Storybook: https://ideativedigital.github.io/chakra-datepicker/
- Deploy workflow: https://github.com/ideativedigital/chakra-datepicker/actions/workflows/storybook-pages.yml

## Local development

Start Storybook locally:

```bash
pnpm storybook
```

Build Storybook static files:

```bash
pnpm storybook:build
```

## Stories location

- `storybook/calendar.stories.tsx`
- `storybook/date-picker.stories.tsx`
- `storybook/date-range-picker.stories.tsx`

## Deployment

Storybook is deployed to GitHub Pages through `.github/workflows/storybook-pages.yml` on:

- push to `main`
- manual runs (`workflow_dispatch`)
