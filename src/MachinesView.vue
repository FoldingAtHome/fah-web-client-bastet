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
import MachineView   from './MachineView.vue'
import MachinesTable from './MachinesTable.vue'


function mach_cmp(a, b) {
  let cmp = b.is_direct() - a.is_direct()
  if (cmp) return cmp

  cmp = b.is_connected() - a.is_connected()
  if (cmp) return cmp

  return a.get_name().localeCompare(b.get_name())
}


export default {
  name: 'MachinesView',
  components: {MachineView, MachinesTable},


  computed: {
    machs()   {return Array.from(this.$machs).sort(mach_cmp)},
    compact() {return (this.$adata.config || {}).compact},


    hide_disconnected() {
      // Not until machines had time to connect
      return (this.$adata.config || {}).hide_disconnected &&
        !this.$node.is_connecting()
    },


    shown() {
      return this.machs
        .filter(mach => !mach.is_hidden() && !this.is_left_out(mach))
    },


    hidden_count() {return this.machs.filter(this.is_left_out).length}
  },


  methods: {
    is_left_out(mach) {
      // The direct machine and its copy from the account are handled by
      // Machine.is_hidden()
      return this.hide_disconnected && !mach.is_connected() &&
        !mach.is_direct() && !mach.is_hidden()
    }
  }
}
</script>

<template lang="pug">
.machines-view.page-view
  MainHeader

  .view-body
    .machines-view-header.view-panel
      .no-data(v-if="$machs.is_empty")
        p No folding machines found.
        p Login or install the Folding@home client software.
        p.
         If you are using Brave browser, please use "Shields Down" for
         this site.

      template(v-else)
        table.machines-info.view-table
          thead
            tr
              th Total PPD
              th Actions

          tbody
            tr
              td(title="Current total estimated Points Per Day")
                | {{$machs.ppd.toLocaleString()}}
              td
                .machines-actions
                  Button(text="Fold All",
                  @click="$root.fold()", success, icon="play",
                  :disabled="$machs.is_empty",
                  title="Start folding on all machines")

                  Button(text="Pause All",
                    @click="$root.pause()", icon="pause",
                    :disabled="$machs.is_empty",
                    title="Pause folding on all machines")

        .hidden-machines(v-if="hidden_count")
          | {{hidden_count}} disconnected
          | machine{{hidden_count == 1 ? '' : 's'}} hidden

    MachinesTable(v-if="compact && shown.length", :machs="shown")

    template(v-else, v-for="mach in shown")
      MachineView(v-if="!mach.is_hidden()", :mach="mach")
</template>

<style lang="stylus">
.machines-view .view-body
  .machines-view-header
    display flex
    flex-direction column
    padding 0
    overflow hidden

    .no-data
      text-align center

    .machines-info
      th, td
        text-align right

      > thead > tr > th:last-of-type
        width 100%

      .machines-actions
        justify-content end
        display flex
        gap var(--gap)

    .hidden-machines
      padding var(--gap)
      text-align center
      opacity 0.7

@media (max-width 600px)
  .machines-view .view-body
    .machines-view-header .machines-info
      .machines-actions
        .button > span
          display none
</style>
