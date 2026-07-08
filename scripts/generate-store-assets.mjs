import { spawn } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { tmpdir } from "node:os"
import { fileURLToPath, pathToFileURL } from "node:url"

const scriptDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(scriptDir, "..")
const chromePath = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const sourcePath = resolve(repoRoot, "docs/store-assets/source/store-assets.html")

const assets = [
  {
    id: "01-page-translation",
    output: "docs/store-assets/screenshots/01-page-translation.png",
    width: 1280,
    height: 800,
  },
  {
    id: "02-selection-translation",
    output: "docs/store-assets/screenshots/02-selection-translation.png",
    width: 1280,
    height: 800,
  },
  {
    id: "03-provider-settings",
    output: "docs/store-assets/screenshots/03-provider-settings.png",
    width: 1280,
    height: 800,
  },
  {
    id: "04-site-rules",
    output: "docs/store-assets/screenshots/04-site-rules.png",
    width: 1280,
    height: 800,
  },
  {
    id: "05-input-translation",
    output: "docs/store-assets/screenshots/05-input-translation.png",
    width: 1280,
    height: 800,
  },
  {
    id: "small-promo",
    output: "docs/store-assets/promo/small-promo-440x280.png",
    width: 440,
    height: 280,
  },
  {
    id: "marquee-promo",
    output: "docs/store-assets/promo/marquee-promo-1400x560.png",
    width: 1400,
    height: 560,
  },
]

if (!existsSync(chromePath)) {
  console.error(`Chrome executable not found: ${chromePath}`)
  console.error("Set CHROME_PATH to a local Chrome or Chromium executable and retry.")
  process.exit(1)
}

if (!existsSync(sourcePath)) {
  console.error(`Asset source not found: ${sourcePath}`)
  process.exit(1)
}

for (const asset of assets) {
  const outputPath = resolve(repoRoot, asset.output)
  mkdirSync(dirname(outputPath), { recursive: true })
  rmSync(outputPath, { force: true })
  const profileDir = mkdtempSync(resolve(tmpdir(), "openread-store-assets-"))

  const url = `${pathToFileURL(sourcePath).href}?scene=${encodeURIComponent(asset.id)}`
  const child = spawn(chromePath, [
    "--headless=new",
    "--disable-background-networking",
    "--disable-breakpad",
    "--disable-component-update",
    "--disable-crash-reporter",
    "--disable-gpu",
    "--disable-sync",
    "--disable-features=OptimizationGuideModelDownloading,OptimizationHintsFetching,Translate",
    "--hide-scrollbars",
    "--metrics-recording-only",
    "--no-default-browser-check",
    "--no-first-run",
    "--allow-file-access-from-files",
    "--force-device-scale-factor=1",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=1000",
    `--crash-dumps-dir=${resolve(profileDir, "crashes")}`,
    `--user-data-dir=${profileDir}`,
    `--window-size=${asset.width},${asset.height}`,
    `--screenshot=${outputPath}`,
    url,
  ], {
    stdio: "ignore",
  })

  try {
    await waitForStableFile(outputPath, 20_000)
  }
  catch (error) {
    child.kill("SIGKILL")
    console.error(`Failed to generate ${asset.output}`)
    console.error(error instanceof Error ? error.message : String(error))
    rmSync(profileDir, { force: true, recursive: true })
    process.exit(1)
  }

  child.kill("SIGTERM")
  await waitForExit(child, 2_000).catch(() => {
    child.kill("SIGKILL")
  })
  rmSync(profileDir, { force: true, recursive: true })
  console.log(`Generated ${asset.output}`)
}

async function waitForStableFile(path, timeoutMs) {
  const startedAt = Date.now()
  let previousSize = -1
  let stableTicks = 0

  while (Date.now() - startedAt < timeoutMs) {
    await sleep(250)
    if (!existsSync(path)) {
      continue
    }

    const size = statSync(path).size
    if (size <= 0) {
      continue
    }

    if (size === previousSize) {
      stableTicks += 1
      if (stableTicks >= 2) {
        return
      }
    }
    else {
      previousSize = size
      stableTicks = 0
    }
  }

  throw new Error(`Timed out waiting for screenshot output: ${path}`)
}

function waitForExit(child, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.off("exit", onExit)
      reject(new Error("Timed out waiting for Chrome to exit."))
    }, timeoutMs)

    function onExit() {
      clearTimeout(timer)
      resolve()
    }

    child.once("exit", onExit)
  })
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
