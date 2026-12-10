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
// Most lines rendered to keep a selection intact
const max_rendered = 10000


export default {
  name: 'LogView',
  props: ['mach', 'query'],


  data() {
    return {
      search: '',
      errors: false,
      warnings: false,
      follow: true,
      line_height: 0,
      view_height: 0,
      scroll_percent: 0,
      log_top: 0,
      scroll_ratio: 0,
      top_line: 0,
      selected: null
    }
  },


  watch: {
    count()  {this.update()},
    follow() {this.scroll_to_end()},

    // Removing lines can move the selection without a selectionchange event
    visible_lines() {this.$nextTick(this.selection_change)},

    // Line indices change
    search()   {this.selected = null},
    errors()   {this.selected = null},
    warnings() {this.selected = null},
    'log.length'(length, old) {if (length < old) this.selected = null}
  },


  computed: {
    count() {return this.lines.length},


    visible_lines() {
      let lines = this.lines.slice(this.start, this.end)
      return lines.map(line =>
        [line[0], this.$util.ansi2html(line[1]), this.$util.ansi_class(line[1])])
    },


    log() {
      let log = this.mach.get_data().log || []
      let count = 0
      return log.map(line => [count++, line])
    },


    lines() {
      let lines = this.log

      if (this.match_exp)
        lines = lines.filter(line => line[1].match(this.match_exp))

      return lines
    },


    match_exp() {
      try {
        let exp = new RegExp(this.search, 'i')

        if (this.errors || this.warnings) {
          let exp2 = new RegExp(':[' + (this.errors ? 'E' : '') +
                                (this.warnings ? 'W' : '') + '] :')
          return {[Symbol.match](s) {return s.match(exp) && s.match(exp2)}}
        }

        return exp

      } catch (e) {console.log(e)}
    },


    // Rendered lines.  Only a few screens of lines are rendered, but the
    // selected lines are kept too.  Otherwise the browser loses the selection
    // when its first or last line scrolls out, and copies only what is
    // rendered.
    range() {
      let lh    = this.line_height
      let start = Math.min(Math.max(this.top_line - this.view_lines, 0),
                           this.count)
      let end   = Math.min(this.top_line + this.view_lines * 2, this.count)
      let sel   = this.selected

      // A caret's line is not kept while following new lines
      if (sel && sel[1] < this.count && !(sel[2] && this.follow)) {
        let s = Math.min(start, sel[0])
        let e = Math.max(end,   sel[1] + 1)

        // Only if content_offset can place the lines, give or take a line
        let offset = this.log_top - (this.top_line - s + 1) * lh
        if (e - s <= max_rendered && -2 * lh <= offset &&
            offset + (e - s) * lh <= this.wrapper_height + 2 * lh)
          return [s, e]
      }

      return [start, end]
    },


    start() {return this.range[0]},
    end()   {return this.range[1]},
    view_lines()     {return Math.floor(this.view_height / this.line_height)},
    wrapper_height() {return Math.min(2000000, this.line_height * this.count)},


    content_offset() {
      if (this.end - this.start <= this.view_lines) return 0
      let lineOffset = (this.top_line - this.start + 1)
      let offset = this.log_top - lineOffset * this.line_height
      let max = this.wrapper_height - (this.end - this.start) * this.line_height
      return Math.min(Math.max(offset, 0), max)
    }
  },


  mounted()   {
    this.search = this.query
    this.mach.log_enable(true)

    // Compute log height
    let log = this.$refs.log
    let style = window.getComputedStyle(log)
    this.view_height = parseInt(style.getPropertyValue('height'))

    // Compute line-height
    let e = document.createElement('div')
    e.classList.add('log-line')
    e.innerHTML = 'X'
    log.appendChild(e)
    this.line_height = e.getBoundingClientRect().height
    log.removeChild(e)

    document.addEventListener('selectionchange', this.selection_change)
    this.$watch(() => this.mach.get_data().log, () => this.selected = null)

    this.update()
  },


  unmounted() {
    document.removeEventListener('selectionchange', this.selection_change)
    this.mach.log_enable(false)
  },


  methods: {
    reset() {
      this.search = ''
      this.errors = this.warnings = false
    },


    download() {
      const text = this.lines.map(line => line[1]).join('\n')
      const name = this.mach.get_name().replace(/[^\w/.-]+/g, '_')
      const ts   = this.$util.timestamp()
      const blob = new Blob([text], {type: 'text/plain'})
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href     = url
      a.download = `fah-client-${name}-${ts}.log`
      a.click()
      URL.revokeObjectURL(url)
    },


    line_index(node) {
      let e = node && (node.nodeType == 1 ? node : node.parentElement)
      let line = e && e.closest('.log-line[data-line]')
      if (line && this.$refs.log.contains(line))
        return parseInt(line.dataset.line)
    },


    // The line of a selection end.  Positions between lines map to the next
    // line and positions outside the log to the first or last rendered line.
    line_of(node, offset) {
      let lines = this.$refs.content.children
      if (!lines.length) return

      // -1, 0 or 1 if the position is before, at or after the start of line i
      let range = document.createRange()
      let compare = i => {
        range.setStart(lines[i], 0)
        range.collapse(true)
        return range.comparePoint(node, offset)
      }

      if (!this.$refs.log.contains(node))
        return parseInt(lines[compare(0) <= 0 ? 0 : lines.length - 1]
                        .dataset.line)

      let i = this.line_index(node)
      if (i != undefined) return i

      let lo = 0, hi = lines.length - 1

      while (lo < hi) {
        let mid = (lo + hi) >> 1
        if (compare(mid) <= 0) hi = mid
        else lo = mid + 1
      }

      return parseInt(lines[lo].dataset.line)
    },


    // Records the lines of a selection or caret in the log
    selection_change() {
      let log = this.$refs.log
      let sel = document.getSelection()

      if (!log || !this.$refs.content || !sel.rangeCount ||
          !(log.contains(sel.anchorNode) || log.contains(sel.focusNode)) ||
          (sel.isCollapsed && this.line_index(sel.anchorNode) == undefined))
        return this.selected = null

      let a     = this.line_of(sel.anchorNode, sel.anchorOffset)
      let b     = this.line_of(sel.focusNode,  sel.focusOffset)
      let lo    = Math.min(a, b)
      let hi    = Math.max(a, b)
      let caret = sel.isCollapsed
      let old   = this.selected

      if (isNaN(lo)) this.selected = null
      else if (!old || old[0] != lo || old[1] != hi || old[2] != caret)
        this.selected = [lo, hi, caret]
    },


    update() {
      this.$nextTick(() => {
        this.scroll_to_end()
        this.update_scroll()
      })
    },


    scroll_to_end() {
      if (!this.follow) return
      let log = this.$refs.log
      log.scrollTop = log.scrollHeight
      this.update_scroll()
    },


    update_scroll() {
      let log  = this.$refs.log
      let wrap = this.$refs.wrap
      if (!log || !wrap) return this.log_top = this.top_line = 0

      let height   = wrap.getBoundingClientRect().height
      this.log_top = log.scrollTop

      this.scroll_ratio = Math.max(0,
        Math.min(this.log_top / (height - this.view_height), 1))

      let top = Math.floor((this.count - this.view_lines) * this.scroll_ratio)
      this.top_line = Math.min(Math.max(top, 0), this.count)

      this.follow = 1.0 == this.scroll_ratio
    },


    scroll() {
      let percent = Math.floor(100 * this.scroll_ratio)

      // Compute scroll percent for display
      if (this.scroll_percent != percent &&
        !(this.scroll_percent == 0 && percent == 100)) {
        this.scroll_percent = percent

        clearTimeout(this.fade_timer)
        this.$refs.percent.classList.remove('fade-out')
        this.fade_timer = setTimeout(() => {
          this.$refs.percent.classList.add('fade-out')
        }, 100)
      }

      if (this.timer == undefined)
        this.timer = setTimeout(() => {
          this.timer = undefined
          this.update_scroll()
        }, 250)
    }
  }
}
</script>

<template lang="pug">
.log-view.page-view.fixed-view
  ViewHeader(title="Machine Log", :subtitle="mach.get_name()")

  .view-body
    .view-panel.log-controls
      label Search
      input(v-model="search", type="text")
      label(title="Filter log for error messages").
        #[input(v-model="errors", type="checkbox")] Errors
      label(title="Filter log for warning messages").
        #[input(v-model="warnings", type="checkbox")] Warnings
      Button.button-icon(title="Reset search", icon="repeat", @click="reset")
      Button.button-icon(title="Download log", icon="download",
        @click="download", :disabled="!lines.length")

    .log-percent.fade-out(ref="percent")
      div {{scroll_percent}}%

    .view-panel.log(@scroll="scroll", ref="log")
      .log-line(v-if="!log.length") Loading log...
      .log-line(v-else-if="!count") No matching log lines.

      .log-wrapper(v-else, ref="wrap",
        :style="{height: wrapper_height + 'px'}")
        .log-content(ref="content",
          :style="{'padding-top': content_offset + 'px'}")
          .log-line(v-for="(line, i) in visible_lines", :key="line[0]",
            :data-line="start + i", :class="line[2]", v-html="line[1]")
</template>

<style lang="stylus">
.log-view
  .view-body
    position relative
    font-family var(--mono-font)

    .view-panel
      color var(--log-fg)
      background var(--log-bg)

    .log-controls
      display flex
      flex-wrap wrap
      gap var(--gap)
      align-items center

      input[type=text]
        flex 1

    .log-percent
      position absolute
      left 10%
      top 45%
      width 80%
      margin auto
      text-align center
      font-size 32pt
      opacity 1
      pointer-events none
      color var(--panel-fg)

      &.fade-out
        opacity 0
        transition opacity 1s linear

    .log.view-panel
      flex 1
      overflow auto
      padding var(--gap)

      .log-line
        white-space nowrap
        width max-content
        min-width 100%

        &.log-error
          color var(--log-error-fg)
          background var(--log-error-bg)

        &.log-warn
          color var(--log-warn-fg)
          background var(--log-warn-bg)

        &.log-debug
          color var(--log-debug-fg)
          background var(--log-debug-bg)
</style>
