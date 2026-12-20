# Contributing to Lernigo

Start with the [local setup](README.md#run-the-app-locally). You can check the five guest questions and short stories without a Firebase account.

## Report a problem

Search [existing issues](https://github.com/adi-rthd/lernigo/issues) first. Give each report a title that describes the learner’s problem.

- **Vocabulary or grammar** — Include the level, chapter, German word or sentence, current answer and proposed correction. Explain the grammar or link to a reliable reference. Mention any alternative answer that should also be accepted.
- **Interface** — Include the page, browser, screen size, sign-in state, exact steps, expected result and actual result. Redact names and account details from screenshots.
- **Security or billing** — Keep private details out of public issues. Use GitHub’s private vulnerability reporting option if available. Otherwise request a private contact channel without publishing sensitive details.

## Prepare a pull request

1. Check the [license scope](LICENSE.md). For substantial changes, agree on the approach in an issue first.
2. Create a branch from the latest main. Keep one learner-facing fix or feature per pull request.
3. Preserve existing card IDs so learners keep their history. Use original examples. Leave out textbook scans, copied word lists, private learner records and credentials.
4. Run `node --test src/*.test.js billing/server.test.mjs` on Node 24. Add a regression test for changed logic where possible.
5. For practice changes, check both translation directions, a wrong answer, the next card and progress after reload. For interface changes, test a narrow phone viewport and a desktop viewport. Use a separate test project for signed-in features.
6. Describe the problem, the change and the checks you ran. List anything you could not test. Include before and after screenshots for visual changes.

Submit only work you have permission to share under the applicable terms. Ask the maintainer before sending material outside the covered code.
