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
  name: 'MachineGroup',
  emits: ['pause', 'fold'],
  props: {
    group:   String,
    units:   Array,
    mach:    Object,
    columns: Array,
    header:  {default: true}
  },


  computed: {
    connected() {return this.mach.is_connected()},
    failed()    {return this.mach.get_group(this.group).failed},
    warn()      {return 1 < this.mach.get_group(this.group).failed_wus},


    hide() {
      return (this.$adata.config || {}).hide_empty_groups &&
        !this.mach.has_resources(this.group)
    },


    status() {
      let l = []
      if (this.failed) l.push([this.$t('machine.failed'), this.failed])
      return l
    },


    name() {
      return this.group ? this.$t('machineGroup.named', {group: this.group}) :
        this.$t('machineGroup.default')
    },
  }
}
</script>

<template lang="pug">
.machine-group-header(v-if="header && !hide",
  :style="{'grid-column': `span ${columns.length + 1}`}",
  :class="{error: !!failed, warn: warn}")
  .group-name.header-subtitle {{name}}

  .group-resources(:title="mach.get_resources(group)")
    | {{mach.get_resources(group, 50)}}

  .group-status
    span(v-for="t in status", :title="t[1]", v-html="t[0]")

  .machine-group-actions
    Button.button-icon(v-if="mach.is_paused(group)", icon="play",
      @click="$emit('fold')", :disabled="!connected",
      :title="$t('machineGroup.fold')")

    Button.button-icon(v-else, @click="$emit('pause')", icon="pause",
      :title="$t('machineGroup.pause')", :disabled="!connected")

UnitsView(:units="units", :columns="columns", v-slot="{unit}",
  @menu="(event, unit) => $root.machine_menu(event, mach, group, unit)")
  Button.button-icon(:disabled="!unit.paused || !connected",
    @click="$root.confirm_dump(unit)", icon="trash",
    :title="$t('wus.dump')")

  Button.button-icon(:disabled="!connected",
    :route="`${mach.get_url('/log')}?q=:WU${unit.number}:`",
    icon="list-alt", :title="$t('wus.viewLog')")

  Button.button-icon(:route="'/unit/' + unit.id",
    icon="info-circle", :disabled="!unit.wu",
    :title="$t('wus.viewDetails')")

  Button.button-icon(
    :route="mach.get_url('/view/' + unit.id)", icon="eye",
    :disabled="!unit.wu || !connected", :title="$t('wus.view3d')")
</template>

<style lang="stylus">
.machine-view .machine-group-header
  border-top var(--table-border)
  display flex
  flex-direction row
  gap calc(var(--gap) * 2)
  align-items baseline
  white-space nowrap

  &.error
    border 2px solid var(--error-color) !important

  &.warn
    border 2px solid var(--warn-color) !important

  .group-name
    width 10em
    overflow hidden
    text-overflow ellipsis

  .group-status
    flex 1
    color var(--warn-color)
    font-weight bold
    display flex
    gap var(--gap)
    justify-content end


  .machine-group-actions
    display flex
    flex-direction row
    justify-content end
    gap var(--gap)
</style>
