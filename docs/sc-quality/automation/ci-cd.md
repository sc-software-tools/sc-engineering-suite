---
title: CI/CD pipelines
description: "Publish test results to {{ quality }} from GitHub Actions, Azure Pipelines, GitLab CI and Jenkins, with the upload token as a CI secret and the spool kept as an artefact."
---

# CI/CD pipelines

The same rules apply in every pipeline:

1. **Token.** Store the upload token from **Integrations** as a masked CI secret named `SCQ_TOKEN`. It is only sent over HTTPS, never written to files, and lets the pipeline upload results for one project and repository only.
2. **Install, then `npx scq`.** Add `@sc-quality/cli` as a development dependency, so `npx scq` runs the right package.
3. **Always publish.** Run the import or `npx scq publish` in an always-run step, so failing tests still report.
4. **Keep the spool.** Save `.scq/spool` as an artefact, so results held back by a limit or an outage can be sent later.
5. **Build context** (branch, commit, build number and environment) comes from each system's standard variables. See the [configuration reference](configuration.md#environment-variables).

The upload address is in `sc-quality.json` (`serverUrl`), or set it as the variable `SCQ_SERVER_URL`.

!!! note
    These pipeline files are examples. The commands in them were run locally against an {{ quality }} build; the files themselves have not been run on the hosted CI services.

=== "GitHub Actions"

    ```yaml
    # .github/workflows/tests.yml
    name: tests
    on: [push, pull_request]
    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
          - uses: actions/setup-node@v4
            with: { node-version: 24 }
          - run: npm ci
          - run: npx playwright install --with-deps chromium
          - name: Run tests (the Playwright reporter publishes at the end)
            run: npx playwright test
            env:
              SCQ_TOKEN: ${{ secrets.SCQ_TOKEN }}
          # Other frameworks: import their reports instead, for example
          # - run: npx scq import junit "target/surefire-reports/*.xml"
          - name: Send anything kept in the spool
            if: always()
            run: npx scq publish
            env:
              SCQ_TOKEN: ${{ secrets.SCQ_TOKEN }}
          - name: Keep the spool for a later retry
            if: always()
            uses: actions/upload-artifact@v4
            with: { name: scq-spool, path: .scq/spool, if-no-files-found: ignore }
    ```

=== "Azure Pipelines"

    ```yaml
    # azure-pipelines.yml: .NET tests with TRX. Secret pipeline variable: SCQ_TOKEN.
    trigger: [main]
    pool: { vmImage: ubuntu-latest }
    steps:
      - task: UseDotNet@2
        inputs: { packageType: sdk, version: 8.x }
      - task: NodeTool@0
        inputs: { versionSpec: 24.x }
      - script: npm ci
      - script: dotnet test --logger trx --results-directory TestResults
        displayName: Run tests
      - script: npx scq import trx "TestResults/*.trx"
        displayName: Publish results to {{ quality }}
        condition: always()
        env: { SCQ_TOKEN: $(SCQ_TOKEN) }
      - task: PublishPipelineArtifact@1
        condition: always()
        inputs: { targetPath: .scq/spool, artifact: scq-spool }
        continueOnError: true
    ```

=== "GitLab CI"

    ```yaml
    # .gitlab-ci.yml: pytest with the {{ quality }} plugin. Masked CI/CD variable: SCQ_TOKEN.
    test:
      image: python:3.12
      before_script:
        - apt-get update && apt-get install -y nodejs npm
        - pip install pytest pytest-scq
        - npm ci
      script:
        - pytest --scq-out scq-results.json
      after_script:
        - npx scq import scq-tests scq-results.json
      artifacts:
        when: always
        paths: [scq-results.json, .scq/spool]
    ```

=== "Jenkins"

    ```groovy
    // Jenkinsfile (declarative). Credentials: a "Secret text" credential with id scq-token.
    pipeline {
      agent any
      environment { SCQ_TOKEN = credentials('scq-token') }
      stages {
        stage('Test') {
          steps { sh 'mvn -B test' }
        }
      }
      post {
        always {
          // With the JUnit 5 extension (declared steps, issue links):
          sh 'npx scq import scq-tests target/scq-results.json || true'
          // Or any Surefire XML (no steps):
          // sh 'npx scq import junit "target/surefire-reports/*.xml"'
          sh 'npx scq publish || true'
          archiveArtifacts artifacts: '.scq/spool/**', allowEmptyArchive: true
        }
      }
    }
    ```

## Other CI systems

Any system that can run Node.js 22 or later works. Set `SCQ_BRANCH`, `SCQ_COMMIT`, `SCQ_BUILD` and, if you use them, `SCQ_ENVIRONMENT` and `SCQ_RUN_ID`, because only the systems above are detected automatically.
