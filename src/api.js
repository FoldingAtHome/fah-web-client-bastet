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

import {reactive} from 'vue'


class API {
  constructor(ctx, url, timeout = 24 * 60 * 60 * 1000) {
    this.url      = url
    this.util     = ctx.$util
    this.cache    = ctx.$cache
    this.timeout  = timeout
    this.sid      = ctx.$util.retrieve('fah-sid', 0)
    this.data     = reactive({causes: []})

    this._error_handler = (action, error) => {
      console.error(action + ' failed with "' + error + '"')
      throw {action, error}
    }

    this._check_version()
    this._update_causes()
  }


  sid_clear() {
    this.util.remove('fah-sid')
    delete this.sid
  }


  sid_save(sid) {
    this.sid = sid
    this.util.store('fah-sid', sid)
  }


  get_release() {return 'public'} // TODO


  get_download_url() {
    const release = this.get_release()
    const base    = 'https://foldingathome.org/'

    if (release == 'public') return base + 'download'
    return base + release + '/'
  }


  get_latest_version() {return this.data.latest_version}


  async _check_version() {
    this.data.latest_version = await this.cache.get('latest-version', this.timeout)
    if (this.data.latest_version != undefined) return

    const release = this.get_release()
    const base = 'https://download.foldingathome.org'
    const url  = `${base}/releases/${release}/fah-client/meta.json`
    const r    = await fetch(url)
    const data = await r.json()

    if (data.length) {
      let version = data[0].version

      if (version != undefined && version.length == 3) try {
        version = version.join('.')
        this.cache.set('latest-version', version)
        this.data.latest_version = version
        return
      } catch (e) {}
    }
  }


  get_causes() {return this.data.causes}


  async _update_causes() {
    let causes = await this.fetch({
      path: '/project/cause', action: 'Getting project causes',
      expire: this.timeout})

    delete causes[0]
    causes = Object.values(causes).sort()
    causes.unshift('any')

    for (let cause of causes)
      this.data.causes.push(cause)
  }


  set_error_handler(handler) {this._error_handler = handler}


  async error(response, path, method, data, action, cb) {
    action = action || ('API call ' + method + ' ' + path)
    let error = data ? data.error : response.statusText

    if (cb) {
      let ret = cb(action, error, response)
      if (ret === false) return
    }

    let ret = this._error_handler(action, error, response)
    if (ret !== false) throw {action, error}
  }


  async fetch(args) {
    const {path, method = 'GET', data, action, expire, error_cb} = args

    let error = async (r, data) => {
      return this.error(r, path, method, data, action, error_cb)
    }

    try {
      let url    = new URL(this.url + path)
      let config = {method, headers: {}, credentials: 'include'}

      if (this.sid) config.headers.Authorization = this.sid

      if (data) {
        if (method == 'GET' || method == 'DELETE')
          url.search = new URLSearchParams(data).toString()

        else {
          config.headers['Content-Type'] = 'application/json'
          if (data) config.body = JSON.stringify(data)
        }
      }

      if (expire != undefined) {
        let content = await this.cache.get(url, expire, true)
        if (content != undefined) {
          if (content.status == 404)
            return error(new Response(content.value, {status: 404}))

          if (!content.status ||
              (200 <= content.status && content.status < 300))
            return content.value
        }
      }

      let r
      try {
        r = await fetch(url, config)

      } catch (e) {
        if (!(e instanceof TypeError)) throw e

        // fetch() fails with a TypeError when the server cannot be reached
        console.debug('API error', e)
        return error(new Response, {error:
          'Could not connect to the Folding@home API. Check your internet ' +
          'connection, and that a firewall or browser extension is not ' +
          'blocking ' + this.url + '.'})
      }

      if (r.headers.get('Content-Type') == 'application/json') {
        let content = await r.json()
        if (expire != undefined) await this.cache.set(url, content, r.status)
        if (!r.ok) return error(r, content)

        return content

      } else if (!r.ok) return error(r)

    } catch (e) {
      console.debug('API error', e)
      return error(new Response, {error: 'API error: ' + e})
    }
  }


  async get(path, data, action) {
    return this.fetch({path, method: 'GET', data, action})
  }


  async put(path, data, action) {
    return this.fetch({path, method: 'PUT', data, action})
  }


  async post(path, data, action) {
    return this.fetch({path, method: 'POST', data, action})
  }


  async delete(path, data, action) {
    return this.fetch({path, method: 'DELETE', data, action})
  }
}


export default API
