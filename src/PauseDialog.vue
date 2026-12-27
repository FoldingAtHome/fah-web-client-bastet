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
export default {
  computed: {
    buttons() {
      return [
        {name: 'fold', text: this.$t('button.resume'), icon: 'play',
          success: true},
        {name: 'pause',  text: this.$t('button.pause'),  icon: 'pause'},
        {name: 'finish', text: this.$t('button.finish'), icon: 'clock-o',
          klass: 'state-finish'}
      ]
    }
  },


  methods: {
    async exec() {return this.$refs.dialog.exec()}
  }
}
</script>

<template lang="pug">
Dialog(:buttons="buttons", ref="dialog")
  template(v-slot:header) {{$t('pause.header')}}
  template(v-slot:body) {{$t('pause.body')}}
</template>

<style lang="stylus">
</style>
