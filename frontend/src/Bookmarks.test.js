import { flushPromises, mount } from '@vue/test-utils'
import ElementPlus from 'element-plus'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { api } from './api'
import { i18n } from './i18n'
import Bookmarks from './views/Bookmarks.vue'

const rows = [
  { id: '1', title: 'Vue guide', url: 'https://example.test/vue', memo: '' },
  { id: '2', title: 'Docs', url: 'https://example.test/API', memo: 'Read later' },
  { id: '3', title: 'Reference', url: 'https://example.test/reference', memo: '日本語 memo' },
  { id: '4', title: 'Notes', url: 'https://example.test/notes', memo: null },
]

describe('bookmark filtering', () => {
  let wrapper
  let getBookmarks

  beforeEach(() => {
    i18n.global.locale.value = 'en'
    getBookmarks = vi.spyOn(api, 'getBookmarks').mockResolvedValue(rows)
  })

  afterEach(() => {
    wrapper?.unmount()
    vi.restoreAllMocks()
  })

  async function open() {
    wrapper = mount(Bookmarks, { global: { plugins: [ElementPlus, i18n] } })
    await flushPromises()
  }

  function titles() {
    return wrapper.findAll('tbody a').map((link) => link.text())
  }

  it('filters title, URL and memo locally, preserves order and restores the list', async () => {
    await open()
    const input = wrapper.get('input[aria-label="Filter by title, URL or memo"]')
    expect(titles()).toEqual(rows.map((row) => row.title))

    await input.setValue(' GUIDE ')
    expect(titles()).toEqual(['Vue guide'])
    await input.setValue('api')
    expect(titles()).toEqual(['Docs'])
    await input.setValue('READ LATER')
    expect(titles()).toEqual(['Docs'])
    await input.setValue('日本語')
    expect(titles()).toEqual(['Reference'])
    await input.setValue('example.test')
    expect(titles()).toEqual(rows.map((row) => row.title))

    await input.setValue('does not exist')
    expect(titles()).toEqual([])
    expect(wrapper.text()).toContain('No matching bookmarks')
    expect(wrapper.text()).not.toContain('No bookmarks yet')

    await input.setValue('')
    expect(titles()).toEqual(rows.map((row) => row.title))
    expect(wrapper.text()).not.toContain('No matching bookmarks')
    expect(getBookmarks).toHaveBeenCalledTimes(1)
  })

  it('shows the translated filter label and no-match message in Japanese', async () => {
    i18n.global.locale.value = 'ja'
    await open()
    const input = wrapper.get('input[aria-label="タイトル・URL・メモで絞り込む"]')
    await input.setValue('not found')
    expect(wrapper.text()).toContain('一致するブックマークはありません')
  })

  it('shows the translated filter label and no-match message in Simplified Chinese', async () => {
    i18n.global.locale.value = 'zh-CN'
    await open()
    const input = wrapper.get('input[aria-label="按标题、URL 或备注筛选"]')
    await input.setValue('not found')
    expect(wrapper.text()).toContain('没有匹配的收藏')
  })

  it('keeps the original empty state for an empty bookmark list', async () => {
    getBookmarks.mockResolvedValue([])
    await open()
    expect(wrapper.text()).toContain('No bookmarks yet')
    expect(wrapper.text()).not.toContain('No matching bookmarks')
  })
})
