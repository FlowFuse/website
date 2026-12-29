<template>
  <div ref="root" class="uia not-prose">
    <div class="uia-controls">
      <div class="uia-control">
        <span>Layout</span>
        <div class="uia-options">
          <button v-for="(item, key) in layouts" :key="key" type="button" :aria-pressed="layout === key" @click="pickLayout(key)">{{ item.name }}</button>
        </div>
      </div>
      <div v-if="layout === 'platform'" class="uia-control">
        <span>Page pattern</span>
        <div class="uia-options">
          <button v-for="(item, key) in patterns" :key="key" type="button" :aria-pressed="pattern === key" @click="pattern = key">{{ item.name }}</button>
        </div>
      </div>
      <div class="uia-control">
        <span>Area</span>
        <div class="uia-options">
          <button type="button" :aria-pressed="area === 'all'" @click="area = 'all'">All</button>
          <button v-for="key in layouts[layout].areas" :key="key" type="button" :aria-pressed="area === key" :data-a="key" @click="area = key">
            <i class="uia-dot" />{{ areas[key].name }}
          </button>
        </div>
      </div>
      <div v-if="layout === 'platform'" class="uia-control">
        <span>Right drawer</span>
        <div class="uia-options">
          <button type="button" :aria-pressed="drawer" @click="drawer = true">Open</button>
          <button type="button" :aria-pressed="!drawer" @click="drawer = false">Closed</button>
        </div>
      </div>
    </div>

    <!-- a 1000 by 625 sketch of the app, scaled to the width of the page -->
    <div class="uia-stage" :style="{ height: `${625 * scale}px` }">
      <div class="uia-frame" :class="`uia-show-${area}`" :style="{ transform: `scale(${scale})` }" data-a="app" data-label="App">
        <!-- Platform: top bar, left drawer, a page and the right drawer -->
        <template v-if="layout === 'platform'">
          <div class="uia-topbar" data-part="Top bar">
            <b class="uia-logo">FlowFuse</b><i class="uia-input uia-grow" /><i class="uia-bar strong" style="width: 100px" /><i class="uia-bar" style="width: 24px" />
          </div>
          <div class="uia-body">
            <div class="uia-left" data-part="Left drawer">
              <template v-for="item in navigation" :key="item.name">
                <em v-if="item.group">{{ item.group }}</em>
                <span :class="{ on: item.name === patterns[pattern].nav }">{{ item.name }}</span>
              </template>
            </div>

            <div class="uia-page" data-a="page" data-label="Page">
              <div class="uia-header">
                <div class="uia-row">
                  <div class="uia-col">
                    <strong>
                      <template v-if="isRecord"><u>Instances</u> &rsaquo; <span data-a="inline" data-label="Title">running-2148</span></template>
                      <template v-else>{{ patterns[pattern].title }}</template>
                    </strong>
                    <i class="uia-bar" :style="{ width: isRecord ? '100px' : '230px' }" />
                  </div>
                  <span v-if="isRecord" class="uia-pill" data-a="inline" data-label="Status">running</span>
                  <i class="uia-grow" />
                  <span v-if="pattern !== 'tabbed'" class="uia-button" data-a="inline" data-label="Button">{{ patterns[pattern].action }}</span>
                  <span v-if="isRecord" class="uia-button outline">Actions</span>
                </div>
                <div v-if="patterns[pattern].tabs" class="uia-tabs">
                  <span v-for="(tab, index) in patterns[pattern].tabs" :key="tab" :class="{ on: index === patterns[pattern].activeTab }">{{ tab }}</span>
                </div>
              </div>

              <div class="uia-main">
                <!-- List: a search row and one table -->
                <template v-if="pattern === 'list'">
                  <div class="uia-row"><i class="uia-input uia-grow" /><span class="uia-button outline">Status</span></div>
                  <div class="uia-card uia-table uia-grow" data-a="section" data-label="Table">
                    <div class="uia-tr head"><i class="uia-bar strong" style="width: 44px" /><i style="width: 96px" /><i class="uia-bar strong" style="width: 40px" /></div>
                    <div v-for="row in 8" :key="row" class="uia-tr" :data-a="row === 2 ? 'inline' : null" :data-label="row === 2 ? 'Row' : null">
                      <i class="uia-icon" />
                      <div class="uia-col" style="width: 130px"><i class="uia-bar strong" :style="{ width: `${70 + (row * 23) % 50}px` }" /><i class="uia-bar" style="width: 70px" /></div>
                      <span class="uia-pill" :data-a="row === 1 ? 'inline' : null" :data-label="row === 1 ? 'Status' : null">running</span>
                      <i class="uia-grow" />
                      <span class="uia-button outline" :data-a="row === 1 ? 'inline' : null" :data-label="row === 1 ? 'Button' : null">Open Editor</span>
                    </div>
                  </div>
                </template>

                <!-- Cards: a search row and a stack of cards -->
                <template v-else-if="pattern === 'cards'">
                  <i class="uia-input" />
                  <div v-for="card in 3" :key="card" class="uia-card uia-col pad" data-a="section" data-label="Card">
                    <div class="uia-row"><i class="uia-bar strong" style="width: 110px" /><i class="uia-grow" /><i class="uia-bar" style="width: 80px" /></div>
                    <i class="uia-bar" style="width: 190px" />
                    <div class="uia-row">
                      <div v-for="tile in 3" :key="tile" class="uia-tile">
                        <i class="uia-bar" style="width: 36px" />
                        <strong :data-a="card === 1 && tile === 1 ? 'inline' : null" :data-label="card === 1 && tile === 1 ? 'Counter' : null">{{ tile * card }}</strong>
                      </div>
                    </div>
                  </div>
                </template>

                <!-- Tabbed: whatever sits under the active tab -->
                <template v-else-if="pattern === 'tabbed'">
                  <div class="uia-row stretch uia-grow" data-a="section" data-label="Tab content">
                    <div class="uia-col" style="width: 150px; gap: 11px">
                      <i class="uia-input" />
                      <div v-for="item in 12" :key="item" class="uia-row" style="gap: 6px"><i class="uia-bar strong" style="width: 10px" /><i class="uia-bar" :style="{ width: `${50 + (item * 31) % 70}px` }" /></div>
                    </div>
                    <div class="uia-col uia-grow">
                      <div class="uia-row"><i class="uia-bar strong" style="width: 80px" /><i class="uia-grow" /><span class="uia-button outline">Columns</span></div>
                      <div class="uia-card uia-table uia-grow">
                        <div class="uia-tr head"><i class="uia-bar strong" style="width: 50px" /></div>
                        <div v-for="row in 8" :key="row" class="uia-tr short"><i class="uia-grow" /><i class="uia-bar" style="width: 22px" /><i class="uia-grow" /></div>
                      </div>
                    </div>
                  </div>
                </template>

                <!-- Detail: independent panels about one record -->
                <template v-else-if="pattern === 'detail'">
                  <div class="uia-row stretch uia-grow">
                    <div class="uia-col uia-grow" style="gap: 14px">
                      <div v-for="panel in [6, 5]" :key="panel" class="uia-col" data-a="section" data-label="Panel">
                        <b>{{ panel === 6 ? 'Info' : 'Specs' }}</b>
                        <div class="uia-card">
                          <div v-for="line in panel" :key="line" class="uia-kv"><i class="uia-bar strong" style="width: 64px" /><i class="uia-grow" /><i class="uia-bar" :style="{ width: `${40 + (line * 19) % 50}px` }" /></div>
                        </div>
                      </div>
                    </div>
                    <div class="uia-col uia-grow" data-a="section" data-label="Panel">
                      <b>Recent Activity</b>
                      <div class="uia-card uia-grow">
                        <div v-for="event in 6" :key="event" class="uia-tr tall"><i class="uia-bar" style="width: 46px" /><i class="uia-icon" /><div class="uia-col"><i class="uia-bar strong" style="width: 84px" /><i class="uia-bar" style="width: 104px" /></div></div>
                      </div>
                    </div>
                  </div>
                </template>

                <!-- Settings: a second menu and a form pane -->
                <template v-else>
                  <b>Settings</b>
                  <div class="uia-row stretch uia-grow">
                    <div class="uia-menu"><span class="on">General</span><span>Environment</span><span>Editor</span><span>Security</span><span>Palette</span><span>Launcher</span><span>Alerts</span></div>
                    <div class="uia-col uia-grow pad" style="gap: 15px" data-a="section" data-label="Settings pane">
                      <b>Instance Details</b>
                      <div v-for="width in [150, 80, 40, 110]" :key="width" class="uia-col"><i class="uia-bar strong" style="width: 64px" /><i class="uia-bar" :style="{ width: `${width}px` }" /></div>
                      <div class="uia-row">
                        <div class="uia-col uia-grow"><i class="uia-bar strong" style="width: 170px" /><i class="uia-bar" style="width: 230px" /></div>
                        <span class="uia-button outline" data-a="inline" data-label="Button">Change Version</span>
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>

            <div v-if="drawer" class="uia-right" data-a="section" data-label="Right drawer">
              <b>Expert &middot; Notifications &middot; Details</b>
              <i v-for="height in [38, 66, 44, 44, 44]" :key="height" class="uia-card" :style="{ height: `${height}px` }" />
              <i class="uia-grow" />
              <i class="uia-card" style="height: 84px" />
            </div>
          </div>
        </template>

        <!-- Immersive: top bar, a drawer holding platform pages, and the Node-RED editor -->
        <template v-else-if="layout === 'immersive'">
          <div class="uia-topbar" data-part="Top bar">
            <b class="uia-logo">FlowFuse</b><i class="uia-grow" /><i class="uia-bar strong" style="width: 100px" /><i class="uia-bar" style="width: 24px" />
          </div>
          <div class="uia-body">
            <div class="uia-right wide" data-a="section" data-label="Editor drawer">
              <div class="uia-tabs"><span class="on">Expert</span><span>Overview</span><span>Version History</span><span>Settings</span></div>
              <i v-for="height in [38, 66, 44, 44]" :key="height" class="uia-card" :style="{ height: `${height}px` }" />
              <i class="uia-grow" />
              <i class="uia-card" style="height: 84px" />
            </div>
            <div class="uia-main uia-editor" data-a="page" data-label="Page">
              <div class="uia-row"><b>Node-RED</b><i class="uia-grow" /><span class="uia-button" data-a="inline" data-label="Button">Deploy</span></div>
              <div class="uia-canvas uia-grow"><i v-for="node in 5" :key="node" class="uia-node" :style="{ left: `${40 + node * 78}px`, top: `${50 + (node % 3) * 70}px` }" /></div>
            </div>
          </div>
        </template>

        <!-- Plain: a logo bar and the page, no navigation -->
        <template v-else-if="layout === 'plain'">
          <div class="uia-topbar" data-part="Top bar"><b class="uia-logo">FlowFuse</b></div>
          <div class="uia-main uia-centre" data-a="page" data-label="Page">
            <div class="uia-card uia-col pad" style="width: 420px; gap: 14px" data-a="section" data-label="Step">
              <i class="uia-bar strong" style="width: 180px" /><i class="uia-bar" style="width: 300px" /><i class="uia-input" /><i class="uia-input" />
              <div class="uia-row"><i class="uia-grow" /><span class="uia-button" data-a="inline" data-label="Button">Next</span></div>
            </div>
          </div>
        </template>

        <!-- Box: one centred box, used for sign in and first-time setup -->
        <template v-else>
          <div class="uia-main uia-centre dark">
            <div class="uia-card uia-col pad" style="width: 340px; gap: 14px" data-a="page" data-label="Page">
              <b class="uia-logo">FlowFuse</b><i class="uia-bar" style="width: 200px" /><i class="uia-input" /><i class="uia-input" />
              <span class="uia-button" data-a="inline" data-label="Button">Login</span>
            </div>
          </div>
        </template>

        <div v-if="area === 'dialog'" class="uia-scrim">
          <div class="uia-card uia-dialog" data-a="dialog" data-label="Dialog">
            <b>Create Snapshot</b>
            <div class="uia-col pad" style="gap: 12px"><i class="uia-bar strong" style="width: 70px" /><i class="uia-input" /><i class="uia-bar strong" style="width: 90px" /><i class="uia-input" /></div>
            <div class="uia-row pad"><i class="uia-grow" /><span class="uia-button outline">Cancel</span><span class="uia-button">Create</span></div>
          </div>
        </div>
      </div>
    </div>
    <p class="uia-caption">{{ caption }}</p>

    <div class="uia-definition" :data-a="area === 'all' ? null : area">
      <template v-if="area === 'all'">
        <h4>All areas</h4>
        <p>Every outlined box is an area. They nest: the app holds the page, the page holds sections, and sections hold inline elements. A dialog sits on top of all of them. Pick one area to see only that one.</p>
      </template>
      <template v-else>
        <h4><i class="uia-dot" />{{ areas[area].name }}</h4>
        <p>{{ areas[area].what }}</p>
        <p><strong>Examples:</strong> {{ areas[area].examples }}</p>
        <p v-if="areas[area].code"><strong>In the code:</strong> <code v-for="name in areas[area].code" :key="name">{{ name }}</code></p>
      </template>
    </div>
  </div>
</template>

<script setup>
// The vocabulary itself. Change the wording here, the sketch above only draws it.
const areas = {
    app: {
        name: 'App',
        what: 'The whole browser window, as set up by the layout. It owns everything that stays in place while you move around: the top bar and the left drawer.',
        examples: 'Signing in, switching team and the first load of the app all change the whole app area.',
        code: ['layouts/Platform.vue', 'PageHeader', 'LeftDrawer']
    },
    page: {
        name: 'Page',
        what: 'Everything the current route owns: the page header with its title, tabs and actions, and the main area under it. It is the only part that changes on most navigation.',
        examples: 'The list of hosted instances, the overview of one instance, the Node-RED editor in the immersive layout.',
        code: ['layouts/Page.vue', 'ff-page', 'ff-page-header']
    },
    section: {
        name: 'Section',
        what: 'A self-contained part of a page that has its own data and can change without the rest of the page changing.',
        examples: 'A table, a card, a panel, the content under a tab, a settings pane. The right drawer is one section, whatever it holds: the Expert, notifications or a details view.',
        code: ['RightDrawer', 'ff-data-table']
    },
    dialog: {
        name: 'Dialog',
        what: 'A modal on top of the app. The area is the body of the dialog, between its title and its buttons.',
        examples: 'Confirming a delete, creating a snapshot, inviting a team member.',
        code: ['PlatformDialog', 'Dialog.show()']
    },
    inline: {
        name: 'Inline',
        what: 'A single element inside any other area that changes by itself and keeps its size, so nothing around it moves.',
        examples: 'A button, a table row, a status pill, a counter, the record title in a page header. Toasts count as inline too.',
        code: ['ff-button', 'StatusBadge', 'Alerts.emit()']
    }
}

const layouts = {
    platform: { name: 'Platform', areas: ['app', 'page', 'section', 'dialog', 'inline'], caption: 'The layout behind almost every screen. The page area holds one of five page patterns.' },
    immersive: { name: 'Immersive', areas: ['app', 'page', 'section', 'dialog', 'inline'], caption: 'Used for the hosted and remote instance editors. The editor is the page, and platform pages open in a drawer beside it.' },
    plain: { name: 'Plain', areas: ['app', 'page', 'section', 'dialog', 'inline'], caption: 'A logo bar and a page with no navigation, used for onboarding and embedded pages.' },
    box: { name: 'Box', areas: ['app', 'page', 'inline'], caption: 'One centred box, used for sign in and first-time setup.' }
}

const instanceTabs = ['Overview', 'Devices', 'Version History', 'Assets', 'Audit Log', 'Logs', 'Settings']
const patterns = {
    list: { name: 'List', nav: 'Hosted Instances', title: 'Hosted Instances', action: 'Create Instance', caption: 'A search row and one table. Seen on Hosted Instances, Remote Instances, Dashboards, Groups, Performance and Schemas.' },
    cards: { name: 'Cards', nav: 'Applications', title: 'Applications', action: 'Create Application', caption: 'A search row and a stack of cards. Seen on Applications, Pipelines and the team Home.' },
    tabbed: { name: 'Tabbed', nav: 'Tables', title: 'Tables', tabs: ['Explorer', 'Credentials'], activeTab: 0, caption: 'Tabs in the page header, and the content of the active tab. Seen on Tables, Brokers, Library, Members and Team Settings.' },
    detail: { name: 'Detail', nav: 'Hosted Instances', action: 'Open Editor', tabs: instanceTabs, activeTab: 0, caption: 'One record: its name and status in the page header, then independent panels. Seen on instance, remote instance and application pages.' },
    settings: { name: 'Settings', nav: 'Hosted Instances', action: 'Open Editor', tabs: instanceTabs, activeTab: 6, caption: 'A detail page whose tab holds a second menu and a form pane. Seen on instance, application and team settings.' }
}

const navigation = [
    { name: 'Home' },
    { group: 'Instances', name: 'Hosted Instances' }, { name: 'Remote Instances' },
    { group: 'Operations', name: 'Applications' }, { name: 'Dashboards' }, { name: 'Groups' }, { name: 'Pipelines' }, { name: 'Brokers' }, { name: 'Tables' }, { name: 'Schemas' },
    { group: 'Team Management', name: 'Library' }, { name: 'Members' }
]

const layout = ref('platform')
const pattern = ref('list')
const area = ref('all')
const drawer = ref(true)
const scale = ref(0.75)
const root = ref(null)

const isRecord = computed(() => ['detail', 'settings'].includes(pattern.value))
const caption = computed(() => {
    const current = layouts[layout.value]
    return layout.value === 'platform' ? `${patterns[pattern.value].name} pattern. ${patterns[pattern.value].caption}` : `${current.name} layout. ${current.caption}`
})

function pickLayout (key) {
    layout.value = key
    if (area.value !== 'all' && !layouts[key].areas.includes(area.value)) {
        area.value = 'all'
    }
}

let observer
onMounted(() => {
    // watch the width of the component, not the sketch, whose height follows the scale
    observer = new ResizeObserver(([entry]) => { scale.value = entry.contentRect.width / 1000 })
    observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<style>
.uia {
    --uia-line: #E5E7EB;
    --uia-bar: #D9DCE1;
    --uia-bar-strong: #9CA3AF;
    --uia-canvas: #F3F4F6;
    --uia-indigo: #4338CA;
    --uia-red: #FF2400;
    margin: 1.5rem 0;
}
.uia [data-a="app"] { --uia-area: #7C3AED; }
.uia [data-a="page"] { --uia-area: #2563EB; }
.uia [data-a="section"] { --uia-area: #0D9488; }
.uia [data-a="dialog"] { --uia-area: #D97706; }
.uia [data-a="inline"] { --uia-area: #DB2777; }

.uia-controls { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; margin-bottom: 0.75rem; }
.uia-control { display: flex; flex-direction: column; gap: 0.3rem; }
.uia-control > span { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #6B7280; }
.uia-options { display: flex; flex-wrap: wrap; gap: 0.3rem; }
.uia-options button { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.25rem 0.7rem; border: 1px solid #D1D5DB; border-radius: 999px; background: #fff; color: #1F2937; font-size: 0.8rem; font-weight: 500; cursor: pointer; }
.uia-options button:hover { border-color: #6B7280; }
.uia-options button[aria-pressed="true"] { background: #111827; border-color: #111827; color: #fff; }
.uia-dot { width: 0.55rem; height: 0.55rem; border-radius: 50%; background: var(--uia-area); }

.uia-stage { position: relative; overflow: hidden; border: 1px solid #D1D5DB; border-radius: 8px; }
.uia-frame { position: absolute; left: 0; top: 0; width: 1000px; height: 625px; transform-origin: 0 0; display: flex; flex-direction: column; background: var(--uia-canvas); color: #6B7280; font-size: 11px; line-height: 1.3; }
.uia-frame * { position: relative; box-sizing: border-box; }
.uia-frame i { display: block; font-style: normal; }
.uia-frame b, .uia-frame strong { color: #111827; font-weight: 600; }
.uia-frame u { color: var(--uia-indigo); text-decoration: none; }
.uia-grow { flex: 1; min-width: 0; min-height: 0; }
.uia-row { display: flex; align-items: center; gap: 10px; }
.uia-row.stretch { align-items: stretch; gap: 14px; }
.uia-col { display: flex; flex-direction: column; gap: 7px; }
.uia-row.pad, .uia-col.pad { padding: 12px; }
.uia-bar { height: 6px; border-radius: 3px; background: var(--uia-bar); flex: none; }
.uia-bar.strong { background: var(--uia-bar-strong); }
.uia-input { height: 26px; border: 1px solid var(--uia-line); border-radius: 4px; background: #fff; flex: none; }
.uia-row > .uia-input.uia-grow { flex: 1; }
.uia-card { background: #fff; border: 1px solid var(--uia-line); border-radius: 5px; }
.uia-button { display: inline-flex; align-items: center; justify-content: center; height: 24px; padding: 0 10px; border-radius: 4px; background: var(--uia-indigo); color: #fff; font-size: 10px; font-weight: 600; flex: none; }
.uia-button.outline { background: #fff; border: 1px solid var(--uia-indigo); color: var(--uia-indigo); }
.uia-pill { display: inline-flex; align-items: center; height: 16px; padding: 0 7px; border: 1px solid #34D399; border-radius: 999px; color: #059669; font-size: 9px; flex: none; }
.uia-icon { width: 16px; height: 16px; border-radius: 3px; background: var(--uia-red); opacity: 0.7; flex: none; }
.uia-logo { color: var(--uia-red) !important; font-size: 16px; font-weight: 700; width: 150px; }

.uia-topbar { height: 42px; flex: none; display: flex; align-items: center; gap: 14px; padding: 0 14px; background: #fff; border-bottom: 1px solid var(--uia-line); }
.uia-body { flex: 1; min-height: 0; display: flex; }
.uia-left { width: 170px; flex: none; display: flex; flex-direction: column; gap: 3px; padding: 12px 10px; background: #fff; border-right: 1px solid var(--uia-line); }
.uia-left em { margin: 8px 0 2px; font-size: 8px; font-style: normal; letter-spacing: 0.06em; text-transform: uppercase; }
.uia-left span { display: flex; align-items: center; height: 22px; padding: 0 7px; border-radius: 4px; color: #1F2937; }
.uia-left span.on { background: var(--uia-indigo); color: #fff; }
.uia-page { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.uia-header { flex: none; padding: 11px 18px 0; background: #fff; border-bottom: 1px solid var(--uia-line); }
.uia-header > .uia-row { padding-bottom: 10px; }
.uia-header strong { font-size: 15px; }
.uia-tabs { display: flex; gap: 16px; }
.uia-tabs span { padding: 0 2px 6px; color: #1F2937; }
.uia-tabs span.on { color: var(--uia-indigo); border-bottom: 2px solid var(--uia-indigo); }
.uia-main { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 11px; padding: 16px 18px; overflow: hidden; }
.uia-main.uia-centre { align-items: center; justify-content: center; }
.uia-main.dark { background: #1F2937; }
.uia-right { width: 250px; flex: none; display: flex; flex-direction: column; gap: 9px; padding: 12px; background: #fff; border-left: 1px solid var(--uia-line); }
.uia-right.wide { width: 380px; border-left: 0; border-right: 1px solid var(--uia-line); }
.uia-table { display: flex; flex-direction: column; }
.uia-tr { display: flex; align-items: center; gap: 12px; height: 42px; padding: 0 11px; border-top: 1px solid var(--uia-line); }
.uia-tr.head { height: 28px; border-top: 0; background: var(--uia-canvas); }
.uia-tr.short { height: 30px; }
.uia-tr.tall { height: 58px; }
.uia-kv { display: flex; align-items: center; height: 26px; padding: 0 10px; border-top: 1px solid var(--uia-line); }
.uia-kv:first-child { border-top: 0; }
.uia-tile { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 7px 9px; border-radius: 4px; background: var(--uia-canvas); }
.uia-tile strong { font-size: 14px; line-height: 1; align-self: flex-start; }
.uia-menu { width: 90px; flex: none; display: flex; flex-direction: column; gap: 12px; padding: 4px 10px; border-right: 1px solid var(--uia-line); font-size: 10px; }
.uia-menu span.on { color: var(--uia-indigo); font-weight: 600; }
.uia-editor { background: #fff; }
.uia-canvas { border: 1px solid var(--uia-line); border-radius: 4px; background-image: linear-gradient(var(--uia-line) 1px, transparent 1px), linear-gradient(90deg, var(--uia-line) 1px, transparent 1px); background-size: 20px 20px; }
.uia-node { position: absolute !important; width: 64px; height: 22px; border: 1px solid var(--uia-bar-strong); border-radius: 4px; background: #fff; }
.uia-scrim { position: absolute !important; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; background: rgb(17 24 39 / 0.45); }
.uia-dialog { width: 380px; }
.uia-dialog > b { display: block; padding: 12px; border-bottom: 1px solid var(--uia-line); font-size: 13px; }
.uia-dialog > .uia-row { border-top: 1px solid var(--uia-line); }

/* the picked area gets an outline and a label, "all" outlines every area */
/* drawn as an overlay, so the white backgrounds inside an area cannot cover its outline */
.uia-frame.uia-show-app::after,
.uia-frame.uia-show-all::after,
.uia-show-page [data-a="page"]::after,
.uia-show-section [data-a="section"]::after,
.uia-show-dialog [data-a="dialog"]::after,
.uia-show-inline [data-a="inline"]::after,
.uia-show-all [data-a]::after { content: ""; position: absolute; inset: 0; z-index: 2; border: 2px solid var(--uia-area); border-radius: 5px; pointer-events: none; }
.uia-frame.uia-show-all::after { border-width: 3px; }
.uia-show-inline [data-a="inline"]::after, .uia-show-all [data-a="inline"]::after { inset: -4px; }
.uia-frame.uia-show-app::before,
.uia-show-page [data-a="page"]::before,
.uia-show-section [data-a="section"]::before,
.uia-show-dialog [data-a="dialog"]::before,
.uia-show-inline [data-a="inline"]::before,
.uia-show-all [data-a]:not([data-a="inline"])::before { content: attr(data-label); position: absolute; left: 0; top: 0; z-index: 2; padding: 2px 7px; border-radius: 5px 0 5px 0; background: var(--uia-area); color: #fff; font-size: 11px; font-weight: 600; line-height: 1.35; white-space: nowrap; }
.uia-show-inline [data-a="inline"]::before { top: auto; bottom: calc(100% + 4px); border-radius: 4px; font-size: 10px; }
.uia-frame.uia-show-all::before { left: auto; right: 0; top: auto; bottom: 0; border-radius: 5px 0 0 0; }
/* the parts of the app area that stay in place */
.uia-show-app [data-part] { outline: 2px dashed #7C3AED; outline-offset: -2px; }
.uia-show-app [data-part]::before { content: attr(data-part); position: absolute; right: 0; bottom: 0; z-index: 2; padding: 2px 7px; border-radius: 5px 0 0 0; background: #7C3AED; color: #fff; font-size: 11px; font-weight: 600; white-space: nowrap; }

.uia-caption { margin: 0.5rem 0 0; font-size: 0.85rem; color: #6B7280; }
.uia-definition { margin-top: 0.75rem; padding: 0.9rem 1.1rem; border: 1px solid #E5E7EB; border-left: 4px solid var(--uia-area, #9CA3AF); border-radius: 8px; background: #F9FAFB; }
.uia-definition h4 { display: flex; align-items: center; gap: 0.5rem; margin: 0 0 0.3rem; font-size: 1.05rem; font-weight: 600; color: #111827; }
.uia-definition p { margin: 0.3rem 0 0; font-size: 0.92rem; color: #1F2937; }
.uia-definition code { margin-right: 0.35rem; padding: 0.05rem 0.35rem; border: 1px solid #E5E7EB; border-radius: 4px; background: #fff; font-size: 0.82em; }
</style>
