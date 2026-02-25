#!/usr/bin/env node

import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { createInterface } from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

const rl = createInterface({ input, output })

const run = (command, args, { allowFailure = false } = {}) => {
  const result = spawnSync(command, args, { stdio: 'inherit', shell: false })
  if (result.error) {
    console.error(result.error.message)
    process.exit(1)
  }
  if (result.status !== 0 && !allowFailure) {
    process.exit(result.status ?? 1)
  }
  return result.status ?? 0
}

const runCapture = (command, args) => {
  const result = spawnSync(command, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    encoding: 'utf8',
    shell: false
  })
  if (result.error || result.status !== 0) {
    const stderr = result.stderr?.trim()
    if (stderr) console.error(stderr)
    process.exit(result.status ?? 1)
  }
  return result.stdout.trim()
}

const readPackageVersion = () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  return pkg.version
}

const ask = async (question, defaultValue = '') => {
  const suffix = defaultValue ? ` [${defaultValue}]` : ''
  const answer = (await rl.question(`${question}${suffix}: `)).trim()
  return answer || defaultValue
}

const askYesNo = async (question, defaultYes = true) => {
  const defaultValue = defaultYes ? 'Y/n' : 'y/N'
  const answer = (await rl.question(`${question} (${defaultValue}): `)).trim().toLowerCase()
  if (!answer) return defaultYes
  return answer === 'y' || answer === 'yes'
}

const main = async () => {
  console.log('\nchakra-datepicker release helper (publish-npm workflow)\n')
  console.log(`Current version: ${readPackageVersion()}`)

  const isDirty = runCapture('git', ['status', '--porcelain']) !== ''
  if (isDirty) {
    const continueWithDirty = await askYesNo(
      'Git working tree is not clean. Continue anyway?',
      false
    )
    if (!continueWithDirty) {
      console.log('Release cancelled.')
      process.exit(0)
    }
  }

  const releaseType = await ask('Version bump (patch/minor/major/prerelease/custom)', 'patch')
  let versionArg = releaseType
  if (releaseType === 'custom') {
    versionArg = await ask('Enter exact next version (e.g. 1.2.3)')
    if (!versionArg) {
      console.error('No version provided.')
      process.exit(1)
    }
  }

  const currentBranch = runCapture('git', ['rev-parse', '--abbrev-ref', 'HEAD'])
  if (currentBranch !== 'main') {
    const continueOnBranch = await askYesNo(
      `You are on branch "${currentBranch}". Continue anyway?`,
      false
    )
    if (!continueOnBranch) {
      console.log('Release cancelled.')
      process.exit(0)
    }
  }

  const runChecks = await askYesNo('Run typecheck and build before versioning?', true)
  if (runChecks) {
    console.log('\nRunning typecheck...')
    run('pnpm', ['run', 'typecheck'])
    console.log('\nRunning build...')
    run('pnpm', ['run', 'build'])
  }

  const bumpNow = await askYesNo(
    'Update package version now? (CI will create the release tag after publish)',
    true
  )
  if (!bumpNow) {
    console.log('Release cancelled before version bump.')
    process.exit(0)
  }

  console.log(`\nRunning npm version ${versionArg} (no local tag)...`)
  run('npm', ['version', versionArg, '--no-git-tag-version'])

  const newVersion = readPackageVersion()
  console.log(`New version: ${newVersion}`)

  run('git', ['add', 'package.json'])
  run('git', ['commit', '-m', `chore(release): v${newVersion}`])

  const runDryPublish = await askYesNo('Run pnpm publish --dry-run as a final check?', true)
  if (runDryPublish) {
    run('pnpm', ['publish', '--access', 'public', '--no-git-checks', '--dry-run'])
  }

  const pushRelease = await askYesNo(
    'Push current branch to origin? (triggers publish-npm on main)',
    true
  )
  if (pushRelease) {
    run('git', ['push'])
    console.log('\nRelease pushed. publish-npm workflow should now run on GitHub.')
  } else {
    console.log('\nRemember to push the release commit manually:')
    console.log('  git push')
  }
}

main()
  .catch(error => {
    console.error(error instanceof Error ? error.message : String(error))
    process.exit(1)
  })
  .finally(() => rl.close())
