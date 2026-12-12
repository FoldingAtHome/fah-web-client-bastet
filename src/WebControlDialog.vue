<!--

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

-->

<script>
const skip_key = 'fah-skip-web-control-version'


export default {
  data() {
    return {
      version: '', url: '', skip: false,
      buttons: [
        {name: 'stay', icon: 'times', text: 'Stay here'},
        {name: 'open', icon: 'arrow-right', text: 'Open new page',
          success: true}
      ]
    }
  },


  mounted() {
    if (!location.hostname.endsWith('.foldingathome.org')) return

    this.$watch(() => {
      const {version, url} = this.$direct.mach.get_info()
      return [version, url]
    }, this.check, {immediate: true})
  },


  methods: {
    check([version, url]) {
      // Reconnecting to the same client should not repeat the prompt.
      if (version == this.version && url == this.url) return
      this.$refs.dialog.close('cancel')

      const util = this.$util
      const current = import.meta.env.PACKAGE_VERSION
      if (!version || !util.version_less(current, version)) return

      // A patch release can use the same Web Control address. Keep the
      // existing one-time refresh for that case and for older clients.
      if (!url || url == location.origin + '/' || url == location.origin) {
        const last = util.retrieve('fah-last-version')
        if (!last || util.version_less(last, version)) {
          util.store('fah-last-version', version)
          location.reload()
        }
        return
      }

      if (!/^https:\/\/v\d+-\d+\.foldingathome\.org\/?$/.test(url)) return
      if (util.retrieve(skip_key, 0) == version) return

      this.version = version
      this.url = url
      this.skip = false
      this.$refs.dialog.exec()
    },


    respond(action) {
      if (action == 'open') location.replace(this.url)
      if (action == 'stay' && this.skip)
        this.$util.store(skip_key, this.version)
    }
  }
}
</script>

<template lang="pug">
Dialog.web-control-dialog(ref="dialog", :buttons="buttons", @close="respond")
  template(v-slot:header) New Web Control address
  template(v-slot:body)
    p Your client (v{{version}}) uses a newer version of Web Control.
    p Open #[b {{url}}] and update your bookmark.
    label
      input(type="checkbox", v-model="skip", focused)
      |  Don't ask again for this client version
</template>

<style lang="stylus">
.web-control-dialog
  .dialog-body
    overflow-wrap anywhere
</style>
