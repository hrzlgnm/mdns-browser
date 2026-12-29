// Copyright 2026 hrzlgnm
// SPDX-License-Identifier: MIT

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isTauri } from '@tauri-apps/api/core'
import { attachLogger, debug, error, info, LogLevel, warn } from '@tauri-apps/plugin-log'
import { initLogger } from './logger'

vi.mock('@tauri-apps/api/core', () => ({ isTauri: vi.fn() }))
vi.mock('@tauri-apps/plugin-log', async (importOriginal) => ({
  LogLevel: (await importOriginal<typeof import('@tauri-apps/plugin-log')>()).LogLevel,
  attachLogger: vi.fn(),
  debug: vi.fn(),
  error: vi.fn(),
  info: vi.fn(),
  warn: vi.fn(),
}))

const forwarders = { debug, info, warn, error }
const methods = ['debug', 'info', 'warn', 'error'] as const

// initLogger replaces the console methods, so tests hand it spies and put the
// real ones back afterwards.
const realConsole = { ...console }
const printed = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() }

beforeEach(() => {
  Object.assign(console, printed)
  vi.mocked(isTauri).mockReturnValue(true)
  vi.mocked(attachLogger).mockResolvedValue(() => {})
})

afterEach(() => {
  Object.assign(console, realConsole)
  vi.resetAllMocks()
})

describe('initLogger', () => {
  it.each(methods)('prints console.%s locally and forwards it', async (method) => {
    await initLogger()

    console[method]('found', 3)

    expect(printed[method]).toHaveBeenCalledExactlyOnceWith('found', 3)
    expect(forwarders[method]).toHaveBeenCalledExactlyOnceWith('found 3')
  })

  it('formats every kind of argument', async () => {
    await initLogger()
    const withStack = new Error('boom')
    const withoutStack = new TypeError('bad')
    withoutStack.stack = undefined
    const circular: Record<string, unknown> = {}
    circular.self = circular

    console.info(withStack)
    console.info(withoutStack)
    console.info({ port: 80 }, undefined, circular)

    expect(vi.mocked(info).mock.calls).toEqual([
      [withStack.stack],
      ['TypeError: bad'],
      ['{"port":80} undefined [object Object]'],
    ])
  })

  it.each([
    [LogLevel.Trace, 'debug'],
    [LogLevel.Debug, 'debug'],
    [LogLevel.Info, 'info'],
    [LogLevel.Warn, 'warn'],
    [LogLevel.Error, 'error'],
  ] as const)(
    'prints backend level %i via console.%s without echoing it',
    async (level, method) => {
      await initLogger()
      const receive = vi.mocked(attachLogger).mock.calls[0][0]

      receive({ level, message: 'from backend' })

      expect(printed[method]).toHaveBeenCalledExactlyOnceWith('from backend')
      expect(forwarders[method]).not.toHaveBeenCalled()
    },
  )

  it('leaves the console alone outside Tauri', async () => {
    vi.mocked(isTauri).mockReturnValue(false)

    await initLogger()
    console.info('hello')

    expect(info).not.toHaveBeenCalled()
  })

  it('keeps local logging when the backend logger is unavailable', async () => {
    vi.mocked(attachLogger).mockRejectedValue(new Error('no plugin'))

    await initLogger()
    console.info('hello')

    expect(printed.info).toHaveBeenCalledExactlyOnceWith('hello')
    expect(info).not.toHaveBeenCalled()
  })
})
