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


function cmp_wus(a, b) {
  return new Date(b.assign.time).getTime() - new Date(a.assign.time).getTime()
}


function unique_values(l, key) {
  l = l.reduce((set, o) => {set[o[key]] = 1; return set}, {})
  return Object.keys(l).sort()
}


function to_days(ts) {return new Date(ts).getTime() / (24 * 60 * 60 * 1000)}


function array_reduce_num(a, key, f) {
  return a.reduce((min, o) => {
      let v = o[key]
      if (isFinite(v) && (min == undefined || f(v, min))) return v
      return min
    }, undefined)
}


function array_min(a, key) {return array_reduce_num(a, key, (a, b) => a < b)}
function array_max(a, key) {return array_reduce_num(a, key, (a, b) => b < a)}


function array_avg(a, key) {
  let sum = a.reduce((sum, o) => {
    let v = o[key]
    return isFinite(v) ? sum + v : sum
  }, 0)

  let count = a.reduce((count, o) => count + (isFinite(o[key]) ? 1 : 0), 0)

  return sum / count
}


function filter_unit(filter, unit, key1, key2) {
  return filter[key1] == 'Any' || filter[key1] == unit[key2 || key1]
}


function csv_field(v) {
  if (v == undefined) return ''
  if (typeof v == 'number' && !isFinite(v)) return ''
  v = String(v)
  return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v
}


function format_tpf(tpf) {return tpf ? this.$util.time_interval(tpf) : '???'}
function format_ppd(ppd) {return isFinite(ppd) ? ppd.toLocaleString() : '???'}


export default {
  name: 'WUsView',

  data() {
    return {
      filter: {
        machine:   'Any',
        project:   'Any',
        core:      'Any',
        os:        'Any',
        state:     'Any',
        resources: 'Any',
        complete:  false,
        days:      '',
      }
    }
  },


  computed: {
    columns() {
      return ['Machine', 'Project', 'Core', 'OS', 'Status', 'Progress',
        'TPF', 'PPD', 'Assign Time']
    },


    Unit() {return Unit},
    all_wus() {return Array.from(this.$machs.get_units()).sort(cmp_wus)},


    wus() {
      let days = parseFloat(this.filter.days)

      return this.all_wus.filter(unit =>
        filter_unit(this.filter, unit, 'machine'             ) &&
        filter_unit(this.filter, unit, 'project'             ) &&
        filter_unit(this.filter, unit, 'core'                ) &&
        filter_unit(this.filter, unit, 'os',       'os_title') &&
        filter_unit(this.filter, unit, 'state'               ) &&
        filter_unit(this.filter, unit, 'resources'           ) &&
        (!this.filter.days || !isFinite(this.filter.days) || (() => {
        let time = unit.unit.end_time || unit.assign.time
        return to_days(new Date()) - to_days(time) <= days
        })()) &&

        (!this.filter.complete || unit.wu_progress == 1)
      )
    },


    machines()  {return unique_values(this.all_wus, 'machine')},
    projects()  {return unique_values(this.all_wus, 'project')},
    cores()     {return unique_values(this.all_wus, 'core')},
    oses()      {return unique_values(this.all_wus, 'os_title')},
    states()    {return unique_values(this.all_wus, 'state')},
    resources() {return unique_values(this.all_wus, 'resources')},
    tpf_min()   {return this.format_tpf(array_min(this.wus, 'tpf_secs'))},
    tpf_max()   {return this.format_tpf(array_max(this.wus, 'tpf_secs'))},
    tpf_avg()   {return this.format_tpf(array_avg(this.wus, 'tpf_secs'))},
    ppd_min()   {return format_ppd(array_min(this.wus, 'ppd_raw'))},
    ppd_max()   {return format_ppd(array_max(this.wus, 'ppd_raw'))},
    ppd_avg()   {return format_ppd(this.historical_stats.ppd)},

    historical_stats() {
      let points = 0
      let count  = 0
      let first  = undefined
      let last   = undefined

      for (let unit of this.wus) {
        if (unit.state != 'CREDITED') continue

        let ppd     = unit.ppd_raw
        let seconds = unit.run_time_secs

        if (!isFinite(ppd) || !isFinite(seconds) || seconds <= 0) continue

        // Estimate points produced by this WU from its recorded PPD estimate.
        points += ppd * seconds / 86400
        count++

        // Determine the wall-clock period covered by the retained history.
        let start = new Date(unit.assign.time).getTime()
        let end   = new Date(unit.unit.end_time).getTime()

        // Older/incomplete history may not contain end_time.
        if (!isFinite(end) && isFinite(start)) end = start + seconds * 1000
        if (isFinite(start) && (!first || start < first)) first = start
        if (isFinite(end) && (!last || last < end)) last = end
      }

      if (!count) return {}

      let period = 0
      let days   = parseFloat(this.filter.days)

      // If "Within" is selected, that is the requested observation period.
      // This correctly includes idle time within that period.
      if (this.filter.days !== '' && isFinite(days) && 0 < days)
        period = days * 86400

      // Otherwise use the span of the locally retained matching history.
      else if (first != undefined && last != undefined && first < last)
        period = (last - first) / 1000

      return {
        ppd:    period ? Math.round(points * 86400 / period) : undefined,
        credit: points,
      }
    },


    credit_estimated_sum() {
      return Math.round(this.historical_stats.credit).toLocaleString()
    },
  },

  created() {this.default_filter = Object.assign({}, this.filter)},
  mounted() {this.$machs.wus_enable(true)},


  methods: {
    export_csv() {
      const header = ['Machine', 'Number', 'Project', 'Run', 'Clone', 'Gen',
        'Core', 'OS', 'Status', 'Progress', 'TPF (s)', 'PPD', 'Base Credit',
        'Run Time (s)', 'Assign Time', 'End Time', 'Resources', 'Group',
        'Work Server', 'ID']

      const rows = this.wus.map(u => [
        u.machine, u.number, u.project, u.run, u.clone, u.gen, u.core,
        u.os_title, u.status_title, u.wu_progress, u.tpf_secs, u.ppd_raw,
        u.assign.credit, u.run_time_secs, u.assign.time, u.unit.end_time,
        u.resources, u.group_name, u.work_server, u.id
      ])

      const text = [header, ...rows]
        .map(row => row.map(csv_field).join(',')).join('\r\n') + '\r\n'
      const ts   = this.$util.timestamp()
      const blob = new Blob([text], {type: 'text/csv'})
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href     = url
      a.download = `fah-wus-${ts}.csv`
      a.click()
      URL.revokeObjectURL(url)
    },


    reset() {Object.assign(this.filter, this.default_filter)},
    format_tpf(tpf) {return tpf ? this.$util.time_interval(tpf) : '???'}
  }
}
</script>

<template lang="pug">
.wus-view.page-view
  MainHeader

  .view-body
    HelpBalloon.header-title(name="Work Unit Stats"): p.
      Filter Work Units to compute stats on different groups of units.

    table.view-table.wu-filters
      thead
        tr
          th Machine
          th Project
          th Core
          th OS
          th State
          th Resources
          th Within
          th Complete
          th.actions Actions

      tbody
        tr
          td
            select(v-model="filter.machine")
              option(value="Any") Any
              option(v-for="machine in machines", :value="machine") {{machine}}

          td
            select(v-model="filter.project")
              option(value="Any") Any
              option(v-for="project in projects", :value="project") {{project}}

          td
            select(v-model="filter.core")
              option(value="Any") Any
              option(v-for="core in cores", :value="core") {{core}}

          td
            select(v-model="filter.os")
              option(value="Any") Any
              option(v-for="os in oses", :value="os") {{os}}

          td
            select(v-model="filter.state")
              option(value="Any") Any
              option(v-for="v in states", :value="v") {{v}}

          td
            select(v-model="filter.resources")
              option(value="Any") Any
              option(v-for="r in resources", :value="r") {{r}}

          td(title="Only include units within this number of days.")
            input(v-model="filter.days", type=number, placeholder="days",
              :class="{error: !isFinite(filter.days)}")

          td(title="Only include completed units.")
            input(type="checkbox", v-model="filter.complete")

          td.actions
            span
              Button.button-icon(icon="refresh", @click="reset",
                title="Reset stats filter")

    p(v-if="!wus.length") No matching work units.
    table.view-table.wu-stats(v-else)
      thead
        tr
          th
          th Average
          th Min
          th Max

      tbody
        tr(title="Time Per Frame. Time to complete 1% of the unit.")
          th
            HelpBalloon(name="TPF"): p Time Per Frame
          td {{tpf_avg}}
          td {{tpf_min}}
          td {{tpf_max}}

        tr(title="Points Per Day")
          th
            HelpBalloon(name="PPD"): p.
              Estimated average, min and max over the selected period,
              calculated from locally stored work unit PPD estimates and run
              times. This is not based on the actual credit awarded.

          td {{ppd_avg}}
          td {{ppd_min}}
          td {{ppd_max}}

        tr
          th
            HelpBalloon(name="Estimated Credit"): p.
              Estimated points calculated from locally stored PPD estimates
              and work unit run times. This may differ from the actual credit
              awarded by Folding@home.
          td(colspan="3") {{credit_estimated_sum}}

    .wu-history-title
      HelpBalloon.header-title(name="Recent Work Unit History"): p.
        A log of recent work WUs completed by your machines.

      Button.button-icon(icon="download", @click="export_csv",
        title="Export work unit history as CSV", :disabled="!wus.length")

    .units-view(:style="Unit.get_column_grid_style(columns, ' 1fr')")
      UnitHeaders(:columns="columns") Info

      UnitsView(:units="wus", :columns="columns", v-slot="{unit}")
        Button.button-icon(icon="info-circle",
          :route="`/unit/${unit.id}`", title="View Work Unit details")
</template>

<style lang="stylus">
.wus-view
  .view-body
    .wu-filters
      td
        padding 0

        select, input
          width 100%
          border-radius 0

      .actions
        text-align center

      td.actions
        padding 0 var(--gap)

    .wu-history-title
      display flex
      align-items center
      gap var(--gap)

    .wu-stats
      td, th
        text-align right

      tr > :not(:first-child)
        width 33%
</style>
