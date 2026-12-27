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
  props: ['config', 'cpus', 'gpus', 'advanced', 'version'],


  computed: {
    all_gpus() {
      let gpus = [...this.gpus]
      let ids  = {}
      for (const gpu of gpus) ids[gpu.id] = true

      // Add undetected GPUs
      for (const [id, gpu] of Object.entries(this.config.gpus))
        if (!ids[id])
          gpus.push({id, supported: true,
            description: this.$t('group.undetected')})

      return gpus
    }
  },


  methods: {
    project_key_changed() {if (!this.config.key) this.config.key = 0}
  }
}
</script>

<template lang="pug">
fieldset.settings.view-panel
  legend
    HelpBalloon(:name="$t('group.scheduling')")
      p {{$t('group.schedulingHelp')}}

  .setting
    HelpBalloon(:name="$t('group.onlyIdle')")
      p {{$t('group.onlyIdleHelp')}}

    input(v-model="config.on_idle", type="checkbox",
      :title="$t('group.onlyIdleTitle')")

  template(v-if="$util.version_less('8.3.1', version)")
    .setting
      HelpBalloon(:name="$t('group.battery')")
        p {{$t('group.batteryHelp')}}

      input(v-model="config.on_battery", type="checkbox",
        :title="$t('group.batteryTitle')")

    .setting
      HelpBalloon(:name="$t('group.keepAwake')")
        p {{$t('group.keepAwakeHelp')}}

      input(v-model="config.keep_awake", type="checkbox",
        :title="$t('group.keepAwakeTitle')")

  .setting(v-if="$util.version_less('8.5.6', version)")
    HelpBalloon(:name="$t('group.perfCores')")
      p {{$t('group.perfCoresHelp1')}}
      p {{$t('group.perfCoresHelp2')}}

    input(v-model="config.pin_to_perf_cores", type="checkbox",
      :title="$t('group.perfCoresTitle')")

fieldset.settings.view-panel
  legend
    HelpBalloon(:name="$t('group.resourceUsage')")
      p {{$t('group.resourceUsageHelp')}}

  .setting
    HelpBalloon(:name="$t('group.cpus')")
      p {{$t('group.cpusHelp1')}}
      p {{$t('group.cpusHelp2')}}

    .cpus-input
      input(v-model.number="config.cpus", :min="0", type="range",
        :max="cpus", v-if="0 < cpus")
      span {{$t('group.cpusOf', {cpus: config.cpus, total: cpus})}}

  .setting
    HelpBalloon(:name="$t('group.gpus')")
      p {{$t('group.gpusHelp1')}}
      p {{$t('group.gpusHelp2')}}
      p {{$t('group.gpusHelp3')}}

    table.gpus-input.view-table
      thead
        tr
          th {{$t('group.description')}}
          th {{$t('group.enabled')}}

      tbody
        tr.gpu-row(v-for="gpu in all_gpus",
          :class="{unsupported: !gpu.supported}",
          :title="gpu.supported ? `${gpu.id} ${gpu.description}` : \
            $t('group.unsupportedGpu')")
          td.gpu-description {{gpu.description}}

          td.gpu-enabled
            input(v-if="gpu.supported", type="checkbox",
              v-model="config.gpus[gpu.id].enabled")
            span(v-else) {{$t('group.unsupported')}}

fieldset.settings.view-panel(v-if="advanced")
  legend
    HelpBalloon(:name="$t('group.advanced')")
      p {{$t('group.advancedHelp')}}

  .setting
    HelpBalloon(:name="$t('group.beta')")
      p {{$t('group.betaHelp')}}

    input(v-model="config.beta", type="checkbox",
      :title="$t('group.betaTitle')")

  .setting
    HelpBalloon(:name="$t('group.projectKey')")
      p {{$t('group.projectKeyHelp')}}

    input(v-model="config.key", type="number",
      :title="$t('group.projectKeyTitle')",
      pattern="\\d+", @change="project_key_changed")

  .setting
    HelpBalloon(:name="$t('group.cuda')")
      p {{$t('group.cudaHelp')}}

    input(v-model="config.cuda", type="checkbox", :title="$t('group.cuda')")

  .setting
    HelpBalloon(:name="$t('group.hip')")
      p {{$t('group.hipHelp')}}

    input(v-model="config.hip", type="checkbox", :title="$t('group.hip')")
</template>

<style lang="stylus">
.settings-view
  fieldset
   .cpus-input
      display flex
      gap var(--gap)

      > :first-child
        flex 1

      > span
        white-space nowrap

    .gpus-input
      .gpu-row
        &.unsupported td
          opacity 0.4

        .gpu-enabled, .cuda-enabled, .hip-enabled
          text-align center

      .gpu-description
        max-width 10em
        width 100%
        white-space nowrap
        overflow hidden
        text-overflow ellipsis

    .setting > :first-child
      width 9em
</style>
