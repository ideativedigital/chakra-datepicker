# chakra-datepicker

[![Deploy Storybook to GitHub Pages](https://github.com/ideativedigital/chakra-datepicker/actions/workflows/storybook-pages.yml/badge.svg)](https://github.com/ideativedigital/chakra-datepicker/actions/workflows/storybook-pages.yml)

Date picker components built for Chakra UI with support for single-date selection, date ranges, and a composable calendar API.

## Links

- Repository: [ideativedigital/chakra-datepicker](https://github.com/ideativedigital/chakra-datepicker)
- Storybook: [Live docs](https://ideativedigital.github.io/chakra-datepicker/)
- Storybook docs: [docs/STORYBOOK.md](docs/STORYBOOK.md)
- Recipes:
  - [Calendar recipe](https://github.com/ideativedigital/chakra-datepicker/blob/main/src/calendar/calendar.recipe.ts)
  - [Calendar day recipe](https://github.com/ideativedigital/chakra-datepicker/blob/main/src/calendar/calendar-day.recipe.ts)

## Install

Install the package with your preferred package manager:

```bash
npm install @ideative/chakra-datepicker
```

```bash
yarn add @ideative/chakra-datepicker
```

```bash
pnpm add @ideative/chakra-datepicker
```

This package expects these peer dependencies in your app:

- `react`
- `react-dom`
- `@chakra-ui/react`
- `react-icons`

## Examples

### DatePicker (single date)

```tsx
import { DatePicker } from "@ideative/chakra-datepicker";

export function TravelDateField() {
  return <DatePicker.Simple defaultValue="2026-02-10" name="travelDate" />;
}
```

### DateRangePicker

```tsx
import { DateRangePicker } from "@ideative/chakra-datepicker";

export function TravelRangeField() {
  return <DateRangePicker.Simple startName="startDate" endName="endDate" />;
}
```

### Calendar

```tsx
import { Calendar } from "@ideative/chakra-datepicker";

export function InlineCalendar() {
  return <Calendar.Simple value={new Date("2026-02-10T12:00:00.000Z")} />;
}
```

### Controlled DatePicker

```tsx
import { DatePicker } from "@ideative/chakra-datepicker";
import { useState } from "react";

export function ControlledDatePicker() {
  const [value, setValue] = useState("2026-02-10");

  return <DatePicker.Simple value={value} onValueChange={setValue} />;
}
```
