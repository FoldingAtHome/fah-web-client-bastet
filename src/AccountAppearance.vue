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
import Unit from './unit.js'


const layouts = {
  default: {compact: false, wide: false, columns: Unit.default_columns},
  advanced: {
    compact: true,
    wide:    true,
    columns: ['Machine', 'Group Name', 'Version', 'Status Text', 'Progress',
      'Type', 'TPF', 'ETA', 'Base Credit', 'PPD', 'Project', 'RCG', 'Timeout',
      'Assign Time'],
  }
}


export default {
  props: {account: Object, config: Object},


  watch: {
    'config.dark'(x)    {this.$root.set_dark(x)},
    'config.wide'(x)    {this.$root.set_wide(x)},
    'config.compact'(x) {this.$root.set_compact(x)},
  },


  computed: {
    columns() {return this.config.columns || []},


    lang() {return this.$i18n.locale.value},
    languages() {return this.$i18n.languages},


    unused_cols() {
      let used = this.columns
      let l = []

      for (let col of Unit.field_names)
        if (used.indexOf(col) == -1) l.push(col)

      return l.sort()
    }
  },

  methods: {
    reset_columns() {this.config.columns = Unit.default_columns},

    set_lang(e) {this.$i18n.set_locale(e.target.value)},


    set_layout(name) {
      let layout = layouts[name]
      Object.assign(this.config, layout, {columns: [...layout.columns]})
    }
  }
}
</script>

<template lang="pug">
fieldset.settings.view-panel
  legend
      HelpBalloon(:name="$t('appearance.legend')")
        p {{$t('appearance.help')}}

  .setting.language-setting
    HelpBalloon(:name="$t('appearance.language')")
      p {{$t('appearance.languageHelp')}}
    select(:value="lang", @change="set_lang")
      option(v-for="l in languages", :value="l.code") {{l.name}}

  .setting.dark-setting
    HelpBalloon(:name="$t('appearance.dark')")
      p {{$t('appearance.darkHelp')}}
    input(v-model="config.dark", type="checkbox")

  .setting.compact-setting
    HelpBalloon(:name="$t('appearance.compact')")
      p {{$t('appearance.compactHelp')}}
    input(v-model="config.compact", type="checkbox")

  .setting.wide-setting
    HelpBalloon(:name="$t('appearance.wide')")
      p {{$t('appearance.wideHelp')}}
    input(v-model="config.wide", type="checkbox")

  .setting.hide-empty-groups-setting
    HelpBalloon(:name="$t('appearance.hideEmpty')")
      p {{$t('appearance.hideEmptyHelp')}}
    input(v-model="config.hide_empty_groups", type="checkbox")

  .columns-setting
    HelpBalloon(:name="$t('appearance.columns')")
      p {{$t('appearance.columnsHelp')}}

    .drag-zones
      .drag-zone
        Button.button-icon(icon="refresh", @click="reset_columns",
          :title="$t('appearance.resetColumns')")
        DragList(:list="columns")

      .drag-zone(:title="$t('appearance.moveDisabled')")
        .fa.fa-trash
        DragList(:list="unused_cols", :removable="false")

  .setting.layout-setting
    HelpBalloon(:name="$t('appearance.layout')")
      p {{$t('appearance.layoutHelp')}}
    .setting-actions
      Button(:text="$t('appearance.layoutDefault')", icon="th-large",
        @click="set_layout('default')",
        :title="$t('appearance.layoutDefaultTitle')")
      Button(:text="$t('appearance.layoutAdvanced')", icon="th-list",
        @click="set_layout('advanced')",
        :title="$t('appearance.layoutAdvancedTitle')")
</template>

<style lang="stylus">
.account-view
  .columns-setting
    width 100%

    label
      color var(--subtitle-color)

    .drag-zones
      display flex
      gap var(--gap)
      flex-direction column
      margin-top var(--gap)
      font-size 90%

      .drag-zone
        display flex
        gap var(--gap)
        align-items center

        .fa
          font-size 20pt
          width 1em

        .drag-list
          flex 1
          flex-wrap wrap

          li
            white-space nowrap

@media (max-width 800px)
  .account-view
    fieldset.settings >
      .wide-setting, .columns-setting, .wide-setting
        display none
</style>
