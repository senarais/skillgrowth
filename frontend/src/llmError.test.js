import { ElMessage } from 'element-plus'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { i18n } from './i18n'
import { showApiError, warnIfExtractionFailed } from './llmError'

vi.mock('element-plus', () => ({
  ElMessage: Object.assign(vi.fn(), { error: vi.fn() }),
}))

describe('LLM error toasts', () => {
  let router
  let close

  beforeEach(() => {
    vi.clearAllMocks()
    router = { push: vi.fn() }
    close = vi.fn()
    ElMessage.mockReturnValue({ close })
  })

  function expectSettingsToast(type, text) {
    expect(ElMessage).toHaveBeenCalledTimes(1)
    const [options] = ElMessage.mock.calls[0]
    expect(options).toMatchObject({ type, showClose: true, duration: 10000 })
    expect(options.message.type).toBe('span')
    expect(options.message.children[0]).toBe(text)
    const link = options.message.children[2]
    expect(link.type).toBe('a')
    expect(link.props.href).toBe('/settings')
    expect(link.children).toBe(i18n.global.t('common.goToSettings'))

    const event = { preventDefault: vi.fn() }
    link.props.onClick(event)
    expect(event.preventDefault).toHaveBeenCalledOnce()
    expect(close).toHaveBeenCalledOnce()
    expect(router.push).toHaveBeenCalledExactlyOnceWith('/settings')
  }

  it('shows the fallback error without a Settings link for ordinary errors', () => {
    showApiError(new Error('ordinary error'), 'Try again', router)

    expect(ElMessage.error).toHaveBeenCalledExactlyOnceWith('Try again')
    expect(ElMessage).not.toHaveBeenCalled()
    expect(router.push).not.toHaveBeenCalled()
  })

  it('shows the unavailable LLM message and links to Settings', () => {
    showApiError({ llmUnavailable: true, message: 'LLM is unavailable' }, 'Try again', router)

    expect(ElMessage.error).not.toHaveBeenCalled()
    expectSettingsToast('error', 'LLM is unavailable')
  })

  it.each([{}, null, { extraction_error: '' }])('does not warn without an extraction error (%j)', (result) => {
    expect(warnIfExtractionFailed(result, router)).toBe(false)
    expect(ElMessage).not.toHaveBeenCalled()
    expect(ElMessage.error).not.toHaveBeenCalled()
  })

  it('warns and returns true when extraction failed after saving', () => {
    expect(warnIfExtractionFailed({ extraction_error: 'synthetic failure' }, router)).toBe(true)

    expect(ElMessage.error).not.toHaveBeenCalled()
    expectSettingsToast('warning', i18n.global.t('common.savedWithoutExtraction'))
  })
})
