/**
 * @description F4: locale, content type and branch are validated before a path is built.
 * No file is touched.
 */

import { config as appConfig } from '../src/config'
import { getPathKeys } from '../src/util/index'

const keysOf = (p: string) => p.split('/').filter(Boolean)
const entryKeys = keysOf(appConfig.contentStore.patterns.entry)
const branchKeys = keysOf(appConfig.contentStore.patternsWithBranch.entry)
const assetKeys = keysOf(appConfig.contentStore.patterns.asset)

describe('F4 path segment validation', () => {
  test('normal values are accepted', () => {
    expect(getPathKeys(entryKeys, { locale: 'en-us', _content_type_uid: 'blog_post' }))
      .toEqual(['en-us', 'data', 'blog_post'])
    expect(getPathKeys(branchKeys, { branch: 'main', locale: 'fr-fr', _content_type_uid: 'page' }))
      .toEqual(['main', 'fr-fr', 'data', 'page'])
  })

  const bad = ['.', '../x', '..', 'a/b', 'a\\b', 'a..b', 'a\u0000b', '/etc', '..\\x']
  bad.forEach((value) => {
    test(`locale ${JSON.stringify(value)} is rejected`, () => {
      expect(() => getPathKeys(entryKeys, { locale: value, _content_type_uid: 'blog' })).toThrow()
    })
    test(`content type ${JSON.stringify(value)} is rejected`, () => {
      expect(() => getPathKeys(entryKeys, { locale: 'en-us', _content_type_uid: value })).toThrow()
    })
    test(`branch ${JSON.stringify(value)} is rejected`, () => {
      expect(() => getPathKeys(branchKeys, { branch: value, locale: 'en-us', _content_type_uid: 'blog' })).toThrow()
    })
  })

  test('a custom pattern key is checked too', () => {
    const keys = ['data', ':uid', ':locale']
    expect(getPathKeys(keys, { uid: 'blt123', locale: 'en-us' })).toEqual(['data', 'blt123', 'en-us'])
    expect(() => getPathKeys(keys, { uid: '../x', locale: 'en-us' })).toThrow()
    expect(() => getPathKeys(keys, { uid: 'a/b', locale: 'en-us' })).toThrow()
  })

  test('a number is accepted as text, as in the asset store', () => {
    expect(getPathKeys([':uid'], { uid: 12 })).toEqual(['12'])
  })

  test('empty string and non string values are rejected', () => {
    expect(() => getPathKeys(entryKeys, { locale: '', _content_type_uid: 'blog' })).toThrow()
    expect(() => getPathKeys(entryKeys, { locale: true, _content_type_uid: 'blog' })).toThrow()
    expect(() => getPathKeys(assetKeys, { locale: {}, branch: 'main' })).toThrow()
  })
})
