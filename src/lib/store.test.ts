// Copyright 2026 hrzlgnm
// SPDX-License-Identifier: MIT

import { get } from 'svelte/store'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isTauri } from '@tauri-apps/api/core'
import { browseMany, localNetworkStatus, stopBrowse } from 'tauri-plugin-mdns-api'
import type { ResolvedService } from 'tauri-plugin-mdns-api'

const loadFile = vi.hoisted(() => vi.fn())

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn(), isTauri: vi.fn() }))
vi.mock('@tauri-apps/api/app', () => ({ setTheme: vi.fn() }))
vi.mock('@tauri-apps/api/window', () => ({
  getCurrentWindow: () => ({ setTheme: vi.fn() }),
}))
vi.mock('@tauri-apps/plugin-store', () => ({ Store: { load: loadFile } }))
vi.mock('tauri-plugin-mdns-api', () => ({
  browseMany: vi.fn(),
  browseTypes: vi.fn(),
  getProtocolFlags: vi.fn(),
  localNetworkStatus: vi.fn(),
  onDaemonStatusChanged: vi.fn(),
  onInterfacesChanged: vi.fn(),
  onMetricsChanged: vi.fn(),
  onServiceRemoved: vi.fn(),
  onServiceResolved: vi.fn(),
  onServiceTypeFound: vi.fn(),
  requestLocalNetworkAccess: vi.fn(),
  setInterfaces: vi.fn(),
  setProtocolFlags: vi.fn(),
  stopBrowse: vi.fn(),
  subscribeDaemonStatus: vi.fn(),
  subscribeInterfaces: vi.fn(),
  subscribeMetrics: vi.fn(),
  verifyInstance: vi.fn(),
}))

// The store module keeps its cooldown, listener and store handles in module
// state, so every test loads a fresh copy.
async function loadStore() {
  vi.resetModules()
  return import('./store')
}

beforeEach(() => {
  vi.useFakeTimers({ now: 1_000_000 })
  vi.spyOn(console, 'debug').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

describe('theme', () => {
  function stubDocument() {
    const root = { dataset: {} as Record<string, string>, style: { setProperty: vi.fn() } }
    vi.stubGlobal('document', { documentElement: root })
    return root
  }

  function stubSavedTheme(saved: unknown) {
    const file = {
      get: vi.fn().mockResolvedValue(saved),
      set: vi.fn().mockResolvedValue(undefined),
      save: vi.fn().mockResolvedValue(undefined),
    }
    vi.mocked(isTauri).mockReturnValue(true)
    loadFile.mockResolvedValue(file)
    return file
  }

  it('follows the system theme until a theme is chosen', async () => {
    const root = stubDocument()
    let notify: (event: { matches: boolean }) => void = () => {}
    vi.stubGlobal('window', {
      matchMedia: () => ({
        matches: false,
        addEventListener: (_: string, listener: typeof notify) => (notify = listener),
      }),
    })
    const store = await loadStore()

    await store.initTheme()
    expect(root.dataset.theme).toBe('light')

    notify({ matches: true })
    expect(get(store.systemTheme)).toBe('dark')
    expect(root.dataset.theme).toBe('dark')

    store.setTheme('light')
    notify({ matches: false })
    notify({ matches: true })
    expect(root.dataset.theme).toBe('light')
  })

  it('follows the system theme on webviews with only the legacy listener API', async () => {
    const root = stubDocument()
    let notify: (event: { matches: boolean }) => void = () => {}
    vi.stubGlobal('window', {
      matchMedia: () => ({
        matches: true,
        addListener: (listener: typeof notify) => (notify = listener),
      }),
    })
    const store = await loadStore()

    await store.initTheme()
    expect(root.dataset.theme).toBe('dark')

    notify({ matches: false })
    expect(root.dataset.theme).toBe('light')
  })

  it('restores the saved theme', async () => {
    const root = stubDocument()
    stubSavedTheme('dark')
    const store = await loadStore()

    await store.initTheme()

    expect(get(store.currentTheme)).toBe('dark')
    expect(root.dataset.theme).toBe('dark')
  })

  it('ignores a saved theme that no longer exists', async () => {
    stubSavedTheme('retired-theme')
    const store = await loadStore()

    await store.initTheme()

    expect(get(store.currentTheme)).toBe('system')
  })

  it('keeps the default theme when the saved one cannot be read', async () => {
    vi.mocked(isTauri).mockReturnValue(true)
    loadFile.mockRejectedValue(new Error('unreadable'))
    const store = await loadStore()

    await store.initTheme()

    expect(get(store.currentTheme)).toBe('system')
  })

  it('saves a newly chosen theme', async () => {
    const file = stubSavedTheme(undefined)
    const store = await loadStore()
    await store.initTheme()
    expect(file.set).not.toHaveBeenCalled()

    store.setTheme('light')

    await vi.waitFor(() => expect(file.save).toHaveBeenCalledOnce())
    expect(file.set).toHaveBeenCalledWith('theme', 'light')
  })
})

describe('restartBrowsing', () => {
  const types = ['_http._tcp.local.']

  // A foregrounded phone that is browsing and holds one expired service.
  async function loadSuspendedStore() {
    const store = await loadStore()
    store.desktop.set(false)
    store.browsing.set(true)
    store.serviceTypes.set(types)
    store.resolved.set(new Map([['Test', { dead: true } as ResolvedService]]))
    vi.mocked(localNetworkStatus).mockResolvedValue('granted')
    return store
  }

  it('stops and browses the known types again', async () => {
    const store = await loadSuspendedStore()

    await store.restartBrowsing()

    expect(stopBrowse).toHaveBeenCalledOnce()
    expect(browseMany).toHaveBeenCalledExactlyOnceWith(types)
    expect(vi.mocked(stopBrowse).mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(browseMany).mock.invocationCallOrder[0],
    )
  })

  it.each<[string, (store: Awaited<ReturnType<typeof loadStore>>) => void]>([
    ['on desktop', (store) => store.desktop.set(true)],
    ['while not browsing', (store) => store.browsing.set(false)],
    ['without dead services', (store) => store.resolved.set(new Map())],
    ['without known service types', (store) => store.serviceTypes.set([])],
  ])('does nothing %s', async (_, arrange) => {
    const store = await loadSuspendedStore()
    arrange(store)

    await store.restartBrowsing()

    expect(stopBrowse).not.toHaveBeenCalled()
    expect(browseMany).not.toHaveBeenCalled()
  })

  it('restarts once per cooldown', async () => {
    const store = await loadSuspendedStore()

    await store.restartBrowsing()
    vi.advanceTimersByTime(4999)
    await store.restartBrowsing()
    expect(browseMany).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(1)
    await store.restartBrowsing()
    expect(browseMany).toHaveBeenCalledTimes(2)
  })

  it('reports revoked network access instead of restarting', async () => {
    const store = await loadSuspendedStore()
    vi.mocked(localNetworkStatus).mockResolvedValue('denied')

    await store.restartBrowsing()

    expect(get(store.localNetworkAccess)).toBe('denied')
    expect(browseMany).not.toHaveBeenCalled()
  })

  it('honours a stop during the access check', async () => {
    const store = await loadSuspendedStore()
    vi.mocked(localNetworkStatus).mockImplementation(() => {
      store.browsing.set(false)
      return Promise.resolve('granted')
    })

    await store.restartBrowsing()

    expect(stopBrowse).not.toHaveBeenCalled()
    expect(browseMany).not.toHaveBeenCalled()
  })

  it('honours a stop while the old browse is being stopped', async () => {
    const store = await loadSuspendedStore()
    vi.mocked(stopBrowse).mockImplementation(() => {
      store.browsing.set(false)
      return Promise.resolve()
    })

    await store.restartBrowsing()

    expect(browseMany).not.toHaveBeenCalled()
  })

  it('browses again even when stopping fails', async () => {
    const store = await loadSuspendedStore()
    vi.mocked(stopBrowse).mockRejectedValue(new Error('not browsing'))

    await store.restartBrowsing()

    expect(browseMany).toHaveBeenCalledExactlyOnceWith(types)
  })

  it('announces only a successful restart', async () => {
    const store = await loadSuspendedStore()
    const { toasts } = await import('./toast')
    vi.mocked(browseMany).mockRejectedValueOnce(new Error('daemon gone'))

    await store.restartBrowsing()
    expect(get(toasts)).toEqual([])

    vi.advanceTimersByTime(5000)
    await store.restartBrowsing()
    expect(get(toasts)).toMatchObject([{ title: 'Browsing restarted' }])
  })
})
