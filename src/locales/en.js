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

export default {
  nav: {
    machines: 'Machines',
    wus:      'Work Units',
    stats:    'Stats',
    projects: 'Projects',
    news:     'News',
  },

  button: {
    fold:    'Fold',
    pause:   'Pause',
    finish:  'Finish',
    resume:  'Resume',
    cancel:  'Cancel',
    ok:      'Ok',
    save:    'Save',
    delete:  'Delete',
    add:     'Add',
    dump:    'Dump',
    discard: 'Discard',
    create:  'Create',
    login:   'Login',
    register:'Register',
    logout:  'Logout',
    yes:     'Yes',
    no:      'No',
    unlock:  'Unlock',
    close:   'Close',
    proceed: 'Proceed',
    remove:  'Remove',
    reset:   'Reset',
  },

  appearance: {
    legend:          'Appearance',
    help:            "These settings change Web Control's appearance.  Note, " +
                     'some settings are only available on wide screens.',
    dark:            'Dark mode',
    darkHelp:        'Enables the dark mode theme.',
    compact:         'Compact',
    compactHelp:     'Show all machines in a single table with one row per ' +
                     'Work Unit or resource group.',
    wide:            'Wide Display',
    wideHelp:        'Use full screen width.',
    hideEmpty:       'Hide Empty Groups',
    hideEmptyHelp:   'Hides empty resource groups on the Machines view. ' +
                     'Empty resource groups will still display under ' +
                     'machine settings.',
    columns:         'Work Unit Columns',
    columnsHelp:     'Drag and drop columns to change their position and ' +
                     'visibility.  Note, only the default columns are ' +
                     'displayed on small screens.',
    resetColumns:    'Reset columns to default',
    moveDisabled:    'Move disabled columns here',
    layout:          'Layout',
    layoutHelp:      'Default shows each machine in its own panel with a few ' +
                     'columns.  Advanced shows all machines in one full ' +
                     'width table with more columns.  Both set Compact, Wide ' +
                     'Display and Work Unit Columns which can then be ' +
                     'customized.',
    layoutDefault:   'Default',
    layoutAdvanced:  'Advanced',
    layoutDefaultTitle:  'Use default layout',
    layoutAdvancedTitle: 'Use advanced layout',
    language:        'Language',
    languageHelp:    'Choose the language used by Web Control.  The default ' +
                     'follows your browser language.',
  },

  machines: {
    noneFound:     'No folding machines found.',
    noneLogin:     'Login or install the Folding@home client software.',
    noneBrave:     'If you are using Brave browser, please use "Shields ' +
                   'Down" for this site.',
    totalPPD:      'Total PPD',
    actions:       'Actions',
    totalPPDTitle: 'Current total estimated Points Per Day',
    foldAll:       'Fold All',
    foldAllTitle:  'Start folding on all machines',
    pauseAll:      'Pause All',
    pauseAllTitle: 'Pause folding on all machines',
  },

  machine: {
    editSettings: 'Edit machine settings',
    viewLog:      'View machine log',
    details:      'View Machine details',
    fold:         'Start folding on this machine',
    pause:        'Pause folding on this machine',
    disconnected: 'Disconnected',
    loading:      'Loading...',
    outdated:     'Outdated',
    outdatedTitle:'Client version too old',
    unlinked:     'Unlinked',
    unlinkedTitle:'Machine not linked to F@H account',
    noWork:       'No work',
    noWorkTitle:  'Start folding to download work',
    failed:       'Failed',
    warning:      'Warning',
    warningTitle: 'Check log for errors and warnings',
    direct:       'Direct client at ',
    fahID:        'F@H ID ',
    versionTitle: 'Folding@home client version {version}',
    outdatedDownload:
      'Client version outdated.  Click to open download page',
  },

  settings: {
    title:            'Settings',
    unsavedHeader:    'Unsaved changes',
    unsavedBody:      'You have unsaved configuration changes.  Would you ' +
                      'like to save your changes, discard them or cancel and ' +
                      'stay on this page?',
    newGroupHeader:   'Add New Resource Group',
    name:             'Name',
    machineLegend:    'Machine',
    machineHelp1:     'You can rename the machine or unlink a machine you ' +
                      'no longer use.',
    machineHelp2:     'Machine names can be from 1 to 64 characters in ' +
                      'length and may include a-z, 0-9, dashes (-) and ' +
                      'dots (.).',
    machineHelp3a:    'If the local machine is linked to another account you ' +
                      'can link it to this account by clicking on the',
    machineHelp3b:    'icon.',
    unlinkTitle:      'Unlink machine from this account',
    linkTitle:        'Link machine to this account',
    accountSettings:  'Account Settings',
    resourceGroups:   'Resource Groups',
    default:          'Default',
    groupLegendDefault: 'Default Resource Group',
    groupLegendNamed: 'Resource Group {group}',
    deleteGroup:      'Delete',
    deleteGroupTitle: 'Delete resource group {group}',
    addGroup:         'Add',
    addGroupTitle:    'Add a new resource group',
    unlockTitle:      'Unlock advanced settings',
    unlinkHeader:     'Unlink machine?',
    unlinkBody:       'If you unlink this machine you will lose remote ' +
                      'access. Are you sure you want to unlink?',
    deleteHeader:     'Delete Resource Group?',
    deleteBody:       'Are you sure you want to delete resource group ' +
                      '"{group}"?',
    unlockHeader:     'Unlock Advanced Settings?',
    unlockBody:       'Advanced settings are mainly used for testing ' +
                      'Folding@home. Are you sure you want to unlock ' +
                      'advanced settings?',
  },

  group: {
    scheduling:       'Scheduling',
    schedulingHelp:   'These settings control when Folding@home runs.',
    onlyIdle:         'Only When Idle',
    onlyIdleHelp:     'Enable folding only when your machine is idle.  I.e. ' +
                      'when the mouse and keyboard are not being used.  Note ' +
                      'that folding will not start when idle if your machine ' +
                      'goes to sleep first.',
    onlyIdleTitle:    'Only fold when machine is idle',
    battery:          'While On Battery',
    batteryHelp:      'If this option is disabled, folding will pause when ' +
                      'your machine is running on battery power.',
    batteryTitle:     'Allow folding when machine is on battery',
    keepAwake:        'Keep Awake',
    keepAwakeHelp:    'When enabled, this option prevents your machine from ' +
                      'going to sleep while folding is active and your ' +
                      'machine is not on battery power.',
    keepAwakeTitle:   'Prevent system sleep when folding and not on battery',
    perfCores:        'Pin to Perf Cores',
    perfCoresHelp1:   'On CPUs with both performance and efficiency cores, ' +
                      'such as recent Intel, AMD and ARM processors, restrict ' +
                      'folding to the performance cores.  Some folding cores ' +
                      'run much slower when their work is split between fast ' +
                      'and slow cores.',
    perfCoresHelp2:   'This option has no effect on CPUs without efficiency ' +
                      'cores, on macOS, or if more CPUs are allocated than ' +
                      'there are performance cores.',
    perfCoresTitle:   'Only run folding cores on performance CPU cores',
    resourceUsage:    'Resource Usage',
    resourceUsageHelp:'These settings control the usage of your machine\'s ' +
                      'compute resources.',
    cpus:             'CPUs',
    cpusHelp1:        'Choose how many CPU cores Folding@home should try to ' +
                      'utilize.',
    cpusHelp2:        'Reduce the number of CPUs allocated to folding if your ' +
                      'system runs too slow while Folding@home is running.  ' +
                      'Set to the maximum to earn the most points.  However, ' +
                      'you may also consider reserving a few CPUs if you are ' +
                      'also doing GPU folding.  GPU folding may also need ' +
                      'some CPU power.',
    cpusOf:           '{cpus} of {total}',
    gpus:             'GPUs',
    gpusHelp1:        'Choose which of your GPUs to run Folding@home on.',
    gpusHelp2:        'Some GPUs are not supported by Folding@home either ' +
                      'because they are too old, too new, the necessary ' +
                      'driver software is missing from your computer or the ' +
                      'GPU has known bugs that prevent folding from working ' +
                      'correctly.  If your GPU is not supported you will not ' +
                      'be able to enable it.',
    gpusHelp3:        'Either CUDA, HIP, or OpenCL is required for folding.',
    description:      'Description',
    enabled:          'Enabled',
    unsupported:      'Unsupported',
    unsupportedGpu:   'Unsupported GPU',
    undetected:       'Undetected',
    advanced:         'Advanced',
    advancedHelp:     'These settings are for testing Folding@home.',
    beta:             'Beta Projects',
    betaHelp:         'Enable folding of beta projects.  Beta projects are ' +
                      'in testing and may fail and cause you to lose points.',
    betaTitle:        'Enable beta projects',
    projectKey:       'Project Key',
    projectKeyHelp:   'Project keys are used for internal testing of folding ' +
                      'projects.  Unless you are specially instructed by a ' +
                      'Folding@home researcher to use a project key, leave ' +
                      'this field set to zero.',
    projectKeyTitle:  'Project key',
    cuda:             'Enable CUDA',
    cudaHelp:         'Enable CUDA support.  Normally this should be left ' +
                      'enabled.  Disabling CUDA is used for testing purposes.',
    hip:              'Enable HIP',
    hipHelp:          'Enable HIP support.  Normally this should be left ' +
                      'enabled.  Disabling HIP is used for testing purposes.',
  },

  account: {
    settingsAndLogout: 'Account Settings and Logout',
    loginTitle:        'Login to Folding@home or register a new account',
  },

  common: {
    ago:            '{time} ago',
    expired:        'Expired',
    loading:        'Loading...',
    username:       'Username',
    usernameHelp1:  'Choose a display name for your Folding@home account.',
    usernameHelp2:  'The name does not have to be unique.  It may contain ' +
                    'any characters other than tab and must be between 2 ' +
                    'and 100 characters in length.',
    usernameHelp3a: 'If you wish to remain anonymous enter',
    team:           'Team',
    teamHelp1:      'You may wish to join a Folding@home team.  If you do ' +
                    'not already have a team you can create a new one via ' +
                    'your F@H account settings.',
    teamHelp2a:     'Enter',
    teamHelp2b:     'for no team.',
    passkey:        'Passkey',
    passkeyHelp:    'A passkey allows you to collect bonus points.  Enter a ' +
                    'passkey if you have one, otherwise leave this field ' +
                    'blank.',
    showPasskey:    'Show passkey',
    hidePasskey:    'Hide passkey',
    cause:          'Cause',
    causeHelp:      'You may choose a preferred cause to support.  ' +
                    'Folding@home will try to assign you more work ' +
                    'supporting your preferred cause.',
  },

  stats: {
    anonymous:        'Anonymous',
    rank:             'Rank {rank}',
    top:              'Top {level} Ranked Donor',
    unranked:         'Unranked Ranked Donor',
    points:           '{points} points earned',
    wus:              '{wus} WUs completed',
    activeClients:    'Active Clients',
    active7:          '{n} active clients within 7 days',
    active50:         '{n} active clients within 50 days',
    awards:           'Awards',
    wusAward:         'WUs Award',
    pointsAward:      'Points Award',
    foldingAnon:      'Folding anonymously',
    editTeam:         'Edit team settings.',
    teamTop:          'Top {level} Ranked Team',
    teamUnranked:     'Unranked Team',
    teamPoints:       '{points} points earned',
    teamWus:          '{wus} WUs completed',
    yourContribution: 'Your Contribution',
    contribPoints:    '{points} points ({percent})',
    contribWus:       '{wus} WUs ({percent})',
    noTeam:           'No team selected',
  },

  wus: {
    title:          'Work Unit Stats',
    help:           'Filter Work Units to compute stats on different groups ' +
                    'of units.',
    machine:        'Machine',
    project:        'Project',
    core:           'Core',
    os:             'OS',
    state:          'State',
    resources:      'Resources',
    within:         'Within',
    complete:       'Complete',
    actions:        'Actions',
    any:            'Any',
    days:           'days',
    withinTitle:    'Only include units within this number of days.',
    completeTitle:  'Only include completed units.',
    noMatching:     'No matching work units.',
    average:        'Average',
    min:            'Min',
    max:            'Max',
    tpf:            'TPF',
    tpfHelp:        'Time Per Frame',
    tpfTitle:       'Time Per Frame. Time to complete 1% of the unit.',
    ppd:            'PPD',
    ppdHelp:        'Estimated average, min and max over the selected ' +
                    'period, calculated from locally stored work unit PPD ' +
                    'estimates and run times. This is not based on the ' +
                    'actual credit awarded.',
    ppdTitle:       'Points Per Day',
    credit:         'Estimated Credit',
    creditHelp:     'Estimated points calculated from locally stored PPD ' +
                    'estimates and work unit run times. This may differ ' +
                    'from the actual credit awarded by Folding@home.',
    history:        'Recent Work Unit History',
    historyHelp:    'A log of recent work WUs completed by your machines.',
    viewDetails:    'View Work Unit details',
    viewLog:        'View Work Unit log',
    view3d:         'View 3D protein',
    dump:           'Dump Work Unit',
    resetFilter:    'Reset stats filter',
  },

  // Work unit table columns, keyed by the JSON field name.  A missing entry
  // falls back to the English values in src/unit_fields.json.
  field: {
    header: {
      'Project':     'Project',
      'Type':        'Type',
      'CPUs':        'CPUs',
      'GPUs':        'GPUs',
      'GPUs Text':   'GPUs',
      'Status':      'Status',
      'Status Text': 'Status',
      'Progress':    'Progress',
      'PPD':         'PPD',
      'ETA':         'ETA',
      'TPF':         'TPF',
      'OS':          'OS',
      'OS Text':     'OS',
      'Core':        'Core',
      'Deadline':    'Deadline',
      'Timeout':     'Timeout',
      'RCG':         'RCG',
      'Run Time':    'Run Time',
      'Base Credit': 'Base Credit',
      'Assign Time': 'Assign Time',
      'Number':      'Number',
      'Machine':     'Machine',
      'Work Server': 'Work Server',
      'Version':     'Version',
      'Resources':   'Resources',
      'Group Name':  'Group',
    },
    desc: {
      'Project':     'Project ID',
      'Type':        'CPU or GPU',
      'CPUs':        'Number of CPUs in use',
      'GPUs':        'Number of GPUs in use',
      'GPUs Text':   'A description of the GPUs in use',
      'Status':      'Color coded status icon',
      'Status Text': 'Color coded status icon and text',
      'Progress':    'Percent complete progress bar',
      'PPD':         'Estimated Points Per Day',
      'ETA':         'Estimated time to Work Unit completion',
      'TPF':         'Time Per Frame',
      'OS':          'Operating System icon',
      'OS Text':     'Operating System icon and name',
      'Core':        'Folding core hexadecimal ID',
      'Deadline':    'Time until return deadline',
      'Timeout':     'Time until bonus timeout',
      'RCG':         'Run Clone Generation',
      'Run Time':    'Total Work Unit run time',
      'Base Credit': 'Work Unit base credit',
      'Assign Time': 'Work Unit assignment time in UTC',
      'Number':      'Work Unit number assigned by the machine it is on',
      'Machine':     'The name of the machine',
      'Work Server': 'Work Server that assigned the Work Unit',
      'Version':     'Client version',
      'Resources':   'CPU and GPU compute resources',
      'Group Name':  'Resource group name',
    },
  },

  login: {
    headerLogin:      'Login to Folding@home',
    headerRegister:   'Register a new Folding@home account',
    headerReset:      'Request Folding@home account reset',
    register:         'Register New Account',
    registerTitle:    'Create a new account with Folding@home',
    orLogin:          'Or Login',
    requestReset:     'Request Reset',
    email:            'Email',
    emailHelp1:       'Enter your email address here.',
    emailHelp2:       'A validation email will be sent to this address.  You ' +
                      'must click the link in this email to activate your ' +
                      'Folding@home account.',
    passphrase:       'Passphrase',
    passHelp1:        'Your passphrase or password is a secret phrase that ' +
                      'grants access to your account.  Never share your ' +
                      'passphrase with anyone.  No one at Folding@home will ' +
                      'ever ask for your passphrase.  Only ever enter your ' +
                      'passphrase on foldingathome.org websites.',
    passHelp2:        'When registering your Folding@home account you can ' +
                      'generate a secure passphrase by clicking the refresh ' +
                      'icon.  Make sure you save this passphrase somewhere ' +
                      'safe, preferably in a password manager.',
    passHelp3:        'A passphrase is not the same as a passkey.',
    showPassphrase:   'Show passphrase',
    hidePassphrase:   'Hide passphrase',
    confirmPassphrase: '* Confirm Passphrase',
    generateTitle:    'Generate a memorable and strong random passphrase',
    copyTitle:        'Copy passphrase to clipboard',
    username:         'Username',
    userHelp1:        'You may optionally choose a user name to identify ' +
                      'yourself on Folding@home.  User names may contain any ' +
                      'characters other than tab and can be anywhere from 2 ' +
                      'to 100 characters long.',
    userHelp2:        'Leave this field blank to fold anonymously.',
    team:             'Team',
    teamHelp1:        'You may optionally enter a team number here.',
    teamHelp2:        'Folding@home teams work together to earn folding ' +
                      'points.',
    teamHelp3:        'You can join an existing team or start your own.',
    teamHelp4:        'Enter 0 for no team.',
    passkey:          'Passkey',
    passkeyHelp1:     'A passkey is different from your passphrase.  It is a ' +
                      'unique identifier that differentiates points you earn ' +
                      'from points earned by others who could be using the ' +
                      'same Folding@home user name.',
    passkeyHelp2:     'A passkey must be 31 or 32 characters long and consist ' +
                      'of only hexadecimal characters.',
    passkeyHelp3:     'A passkey is optional.',
    showPasskey:      'Show passkey',
    hidePasskey:      'Hide passkey',
    forgot:           'Forgot your passphrase?',
    starred:          'Starred fields are required, others are optional',
    noPasskeyAsPass:  'Do not use your passkey as your passphrase',
    errMatch:         'Passphrases do not match',
    errTeam:          'Invalid team number',
    errUserLen:       'User name must be empty or between 2 and 100 characters',
    errUserTab:       'User name cannot contain a tab',
    errPasskey:       'Invalid passkey',
    errPassLen:       'Your passphrase must be at least 10 characters long',
    errEmailRequired: 'A valid email address is required',
    errEmail:         'Invalid email address',
  },

  projects: {
    none:     'No active projects.',
    noneHelp: 'While you are folding active projects will display here.',
    legend:   'Project {id}',
    byline:   'By {manager}, {institution}',
    cause:    'Target: {cause}',
    expand:   '+ Expand',
    collapse: '- Collapse',
  },

  news: {
    byline:   'By {author} on {date}.',
    readMore: 'Read more',
  },

  machineGroup: {
    named:   'Group {group}',
    default: 'Default Group',
    fold:    'Start folding in this group',
    pause:   'Pause folding in this group',
  },

  menu: {
    workUnit: 'Work Unit',
    group:    'Group',
    machine:  'Machine',
    log:      'Log',
    details:  'Details',
    view3d:   'View 3D protein',
    dump:     'Dump',
    settings: 'Settings',
    fold:     'Fold',
    pause:    'Pause',
  },

  // Work unit state names, keyed by the state code reported by the client.
  state: {
    ASSIGN:   'Assigning',
    DOWNLOAD: 'Downloading',
    CORE:     'Core',
    RUN:      'Running',
    FINISH:   'Finishing',
    UPLOAD:   'Uploading',
    CLEAN:    'Ended',
    WAIT:     'Waiting',
    PAUSE:    'Paused',
    DUMP:     'Dumping',
    DUMPED:   'Dumped',
    EXPIRED:  'Expired',
    ABORTED:  'Aborted',
    MISSING:  'Missing Data',
    RETRIES:  'Max Retries',
    FAILED:   'Failed',
    REJECTED: 'Rejected',
    CREDITED: 'Credited',
  },

  wait: {
    ASSIGN:   'Assign Wait',
    DOWNLOAD: 'Download Wait',
    CORE:     'Core Wait',
    RUN:      'Run Wait',
    UPLOAD:   'Upload Wait',
    DUMP:     'Dump Wait',
  },

  pause: {
    header: 'Resume, Pause or Finish',
    body:   'Would you like to abort "finishing" and resume continuous ' +
            'folding, pause folding now or finish all the active work units ' +
            'then pause?',
  },
}
