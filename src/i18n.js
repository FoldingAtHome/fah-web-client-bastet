/******************************************************************************\

                  This file is part of the Folding@home Client.

          The fah-client runs Folding@home protein folding simulations.
                    Copyright (c) 2001-2026, foldingathome.org
                               All rights reserved.

       This program is free software; you can redistribute it and/or modify
       it under the terms of the GNU General Public License as published by
        the Free Software Foundation; either version 3 of the License, or
                       (at your option) any later version.

         This program is distributed in the hope that it will be useful,
          but WITHOUT ANY WARRANTY; without even the implied warranty of
          MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
                   GNU General Public License for more details.

     You should have received a copy of the GNU General Public License along
     with this program; if not, write to the Free Software Foundation, Inc.,
           51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.

                  For information regarding this software email:
                                 Joseph Coffland
                          joseph@cauldrondevelopment.com

\******************************************************************************/

import {ref} from 'vue'
import en    from './locales/en.js'
import zhCN  from './locales/zh-CN.js'


const messages = {
  'en':    en,
  'zh-CN': zhCN,
}

const names = {
  'en':    'English',
  'zh-CN': '简体中文',
}

export const languages = Object.keys(messages).map(code =>
  ({code, name: names[code] || code}))


function detect() {
  try {
    let saved = localStorage.getItem('fah-lang')
    if (saved && messages[saved]) return saved

    let nav = navigator.languages && navigator.languages.length ?
      navigator.languages : [navigator.language || 'en']

    for (let lang of nav) {
      if (messages[lang]) return lang
      if (/^zh/i.test(lang)) return 'zh-CN'
      if (/^en/i.test(lang)) return 'en'
    }

  } catch (e) {}

  return 'en'
}


export const locale = ref(detect())


function lookup(dict, path) {
  let node = dict

  for (let part of path.split('.')) {
    if (node == undefined || node === null) return undefined
    node = node[part]
  }

  return typeof node == 'string' ? node : undefined
}


export function t(path, params) {
  let s = lookup(messages[locale.value] || {}, path)

  if (s == undefined) s = lookup(messages.en, path)

  if (s == undefined) {
    if (import.meta.env.DEV) console.warn('Missing translation:', path)
    return path
  }

  if (params)
    s = s.replace(/\{(\w+)\}/g,
      (m, key) => params[key] == undefined ? m : params[key])

  return s
}


export function has(path) {return lookup(messages.en, path) != undefined}


export function set_locale(code) {
  if (!messages[code]) return
  locale.value = code

  try {
    localStorage.setItem('fah-lang', code)
    document.documentElement.lang = code
  } catch (e) {}
}


set_locale(locale.value)


export default {t, has, locale, languages, set_locale}
