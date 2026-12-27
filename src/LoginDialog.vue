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
  data() {
    return {
      mode:         'login',
      email:        '',
      passphrase:   '',
      passphrase2:  '',
      user:         '',
      team:         0,
      passkey:      '',
      show:         false,
      show_passkey: false,
      show_errors:  false,
    }
  },


  computed: {
    buttons() {
      switch (this.mode) {
      case 'login': return [
        {name: 'cancel', icon: 'times'},
        {name: 'login',  icon: 'sign-in', success: true}
      ]
      case 'register': return [
        {name: 'cancel',   icon: 'times'},
        {name: 'register', icon: 'sign-in', success: true}
      ]
      case 'reset': return [
        {name: 'cancel', icon: 'times'},
        {text: this.$t('login.requestReset'), name: 'reset', icon: 'check',
          success: true}
      ]
      }
    },


    errors() {
      let errors = []

      if (this.mode == 'register') {
        if (this.passphrase != this.passphrase2)
          errors.push(this.$t('login.errMatch'))

        if (this.team && !/^\d+$/.test(this.team))
          errors.push(this.$t('login.errTeam'))

        if (this.user && (this.user.length < 2 || 100 < this.user.length))
          errors.push(this.$t('login.errUserLen'))

        if (this.user && !/^[^\t]*$/.test(this.user))
          errors.push(this.$t('login.errUserTab'))

        if (this.passkey && !/[a-fA-F\d]{30,32}/.test(this.passkey))
          errors.push(this.$t('login.errPasskey'))
      }

      if (this.mode != 'reset' && this.passphrase.length < 10)
        errors.push(this.$t('login.errPassLen'))

      if (!this.email) errors.push(this.$t('login.errEmailRequired'))
      else if (!/.{1,64}@.{4,255}/.test(this.email))
        errors.push(this.$t('login.errEmail'))

      return errors
    },


    valid() {return !this.errors.length},


    star() {return this.mode != 'register' ? '' : '* '},
    email_label()      {return this.star + this.$t('login.email')},
    passphrase_label() {return this.star + this.$t('login.passphrase')},

    passphrase_toggle() {
      return this.show ? this.$t('login.hidePassphrase') :
        this.$t('login.showPassphrase')
    },

    passkey_toggle() {
      return this.show_passkey ? this.$t('login.hidePasskey') :
        this.$t('login.showPasskey')
    }
  },


  methods: {
    async exec(config = {}) {
      this.mode = 'login'
      this.passphrase = this.passphrase2 = ''
      this.show = false

      for (const [key, value] of Object.entries(config))
        this[key] = value

      let response

      while (true) {
        response = await this.$refs.dialog.exec()
        if (response == 'cancel' || this.valid) break
        this.show_errors = true
      }

      let data
      switch (response) {
      case 'login':
        data = {
          email:      this.email,
          passphrase: this.passphrase,
        }
        break

      case 'register':
        data = {
          email:      this.email,
          passphrase: this.passphrase,
          user:       this.user || 'Anonymous',
          team:       parseInt(this.team),
          passkey:    this.passkey || undefined,
        }
        break

      case 'reset':
        data = {email: this.email}
        break
      }

      return {response, data}
    },


    close(action) {
      this.show = false
      this.$refs.dialog.close(action)
    },


    generate_passphrase() {
      this.passphrase = this.passphrase2 = this.$crypto.gen_passphrase()
    },


    copy_passphrase() {navigator.clipboard.writeText(this.passphrase)}
  }
}
</script>

<template lang="pug">
Dialog(:buttons="buttons", ref="dialog", width="40em")
  template(v-slot:header)
    template(v-if="mode == 'login'") {{$t('login.headerLogin')}}
    template(v-else-if="mode == 'register'") {{$t('login.headerRegister')}}
    template(v-else-if="mode == 'reset'") {{$t('login.headerReset')}}

  template(v-slot:body)
    form.login-dialog
      template(v-if="mode == 'login'")
        .actions
          Button(icon="plus", :text="$t('login.register')",
             @click="mode = 'register'",
             :title="$t('login.registerTitle')")

        .text-bar {{$t('login.orLogin')}}

      fieldset.settings
        .setting
          HelpBalloon(:name="email_label")
            p {{$t('login.emailHelp1')}}
            p {{$t('login.emailHelp2')}}

          input(v-model="email", name="email", autocomplete="username")

        .setting(v-if="mode != 'reset'")
          HelpBalloon(:name="passphrase_label")
            p {{$t('login.passHelp1')}}
            p {{$t('login.passHelp2')}}
            p: strong {{$t('login.passHelp3')}}

          input(v-model="passphrase", :type="show ? 'text' : 'password'",
            @keyup.enter="close('login')", name="password",
            autocomplete="current-password")

          .setting-actions
            Button.button-icon(:icon="'eye' + (show ? '' : '-slash')",
              @click="show = !show", :title="passphrase_toggle")

        template(v-if="mode == 'register'")
          .setting
            label {{$t('login.confirmPassphrase')}}
            input(v-model="passphrase2", :type="show ? 'text' : 'password'",
              autocomplete="new-password")
            .setting-actions
              Button.button-icon(icon="refresh", @click="generate_passphrase",
                :title="$t('login.generateTitle')")

              Button.button-icon(icon="copy", @click="copy_passphrase",
                :title="$t('login.copyTitle')")

          .setting
            HelpBalloon(:name="$t('login.username')")
              p {{$t('login.userHelp1')}}
              p {{$t('login.userHelp2')}}

            input(v-model="user")

          .setting
            HelpBalloon(:name="$t('login.team')")
              p {{$t('login.teamHelp1')}}
              p {{$t('login.teamHelp2')}}
              p {{$t('login.teamHelp3')}}
              p {{$t('login.teamHelp4')}}

            input(v-model="team")

          .setting
            HelpBalloon(:name="$t('login.passkey')")
              p {{$t('login.passkeyHelp1')}}
              p {{$t('login.passkeyHelp2')}}
              p {{$t('login.passkeyHelp3')}}

            input(v-model="passkey", :class="{password: !show_passkey}",
              pattern="[\\da-fA-F]{31,32}")
            .setting-actions
              Button.button-icon(:icon="'eye' + (show_passkey ? '' : '-slash')",
                @click="show_passkey = !show_passkey",
                :title="passkey_toggle")

      ul.messages
        template(v-if="mode == 'login'")
          li: a(href="#", @click="mode = 'reset'")
            | {{$t('login.forgot')}}

        template(v-if="mode == 'register'")
          li {{$t('login.starred')}}

        template(v-if="mode == 'register' || mode == 'login'")
          li {{$t('login.noPasskeyAsPass')}}

        template(v-if="show_errors")
          li.error(v-for="msg in errors") {{msg}}

</template>

<style lang="stylus">
.login-dialog
  display flex
  flex-direction column
  text-align center
  gap var(--gap)

  .messages
    margin-left 10em
    text-align left

    .error
      color var(--error-color)

  fieldset.settings
    border none
    padding var(--gap)
    width 100%

    > .setting
      label
        width 10em

  .bar
    border-bottom 1px solid
    width calc(100% - 4 * var(--gap))
    margin var(--gap) calc(2 * var(--gap))

  .text-bar
    font-weight bold
    display flex
    flex-direction row
    padding 0 var(--gap)

    &:before, &:after
      content ""
      flex 1 1
      border-bottom 1px solid
      margin auto

    &:before
      margin-right var(--gap)

    &:after
      margin-left var(--gap)

  .actions
    display flex
    gap var(--gap)
    margin auto
    max-width 25em

  .required
    text-align right
</style>
