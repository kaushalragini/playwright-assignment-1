# Note : Playwright vs @playwrighyt/test

- `playwright` is the code library : browser automation APIs only(launch, navigate, click)
  No test runner. you'd use it for scraping or custom scripts.
- `@playwright/test`includes the core library PLUS the test runner: the
  `test` and`expect`functions, fixtures like `page`, parallel execution, reports , and config.
  for writing tests, always install this one.
